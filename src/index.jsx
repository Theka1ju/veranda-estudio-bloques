import {EditorState, createStandaloneRoot, setAppElement} from 'scratch-gui-src/index-standalone';
import {VerandaStorage} from './storage';
import {FROM_STUDIO, parseVerandaMessage} from './protocol';
import {MESSAGE_OVERRIDES} from './messages';
import './veranda.raw.css';

const params = new URLSearchParams(window.location.search);
const playerOnly = params.get('modo') === 'jugar';

const app = document.getElementById('app');
setAppElement(app);
const state = new EditorState({locale: 'es-419', isPlayerOnly: playerOnly}, () => ({storage: new VerandaStorage()}));
Object.assign(state.store.getState().locales.messages, MESSAGE_OVERRIDES);
const gui = createStandaloneRoot(state, app);
gui.render({
    projectId: '0',
    canSave: false,
    canShare: false,
    canRemix: false,
    canCreateNew: false,
    canCreateCopy: false,
    canEditTitle: false,
    canManageFiles: false,
    canUseCloud: false,
    canChangeLanguage: false,
    backpackVisible: false,
    showComingSoon: false,
    showNewFeatureCallouts: false,
    menuBarHidden: true,
    hideTutorialProjects: true
});

// Solo habla con la página que lo contiene, y solo si es del mismo dominio.
const embedded = window.parent !== window;
const post = (message, transfer = []) => {
    if (embedded) window.parent.postMessage({source: FROM_STUDIO, ...message}, window.location.origin, transfer);
};

const vm = () => state.store.getState().scratchGui.vm;
const isShowing = () => /^SHOWING_WITH(OUT)?_ID$/.test(state.store.getState().scratchGui.projectState.loadingState);

let loading = false;
let changeTimer = null;
const notifyChange = () => {
    if (loading) return;
    clearTimeout(changeTimer);
    changeTimer = setTimeout(() => post({type: 'changed', projectJson: vm().toJSON()}), 800);
};

const load = async project => {
    loading = true;
    try {
        vm().stopAll();
        if (project) {
            await vm().loadProject(project);
        } else {
            const {projectJson} = await import('./default-project');
            await vm().loadProject(JSON.stringify(projectJson()));
        }
        post({type: 'loaded', projectJson: vm().toJSON()});
    } catch (error) {
        post({type: 'error', code: 'load', message: String(error && error.message || error)});
    } finally {
        loading = false;
    }
};

const send = async requestId => {
    try {
        const blob = await vm().saveProjectSb3();
        const project = await blob.arrayBuffer();
        post({type: 'project', requestId, project}, [project]);
    } catch (error) {
        post({type: 'error', code: 'save', message: String(error && error.message || error)});
    }
};

window.addEventListener('message', event => {
    if (event.origin !== window.location.origin || event.source !== window.parent) return;
    const message = parseVerandaMessage(event.data);
    if (!message || !isShowing()) return;
    if (message.type === 'load') load(message.project);
    else send(message.requestId);
});

// Avisa "listo" cuando el proyecto vacío terminó de cargar; desde ahí Veranda puede mandar el suyo.
let ready = false;
const unsubscribe = state.store.subscribe(() => {
    if (ready || !isShowing()) return;
    ready = true;
    unsubscribe();
    vm().on('PROJECT_CHANGED', notifyChange);
    post({type: 'ready'});
});

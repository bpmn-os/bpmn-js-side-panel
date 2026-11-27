import SidePanel from './SidePanel.js';

export { default as createSimpleEntry } from './SimpleEntry.js';
export { default as createCollapsibleEntry } from './CollapsibleEntry.js';
export { default as createControlButton } from './ControlButton.js';
export { default as createSeparator } from './Separator.js';
export {
  default as createTableEntry, CREATE_ICON, DELETE_ICON, LOAD_ICON, SAVE_ICON
} from './TableEntry.js';
export { default as createListEntry } from './ListEntry.js';
export { default as createOrderedListEntry } from './OrderedListEntry.js';

/**
 * The glyph for showing and hiding the panel: Feather's `sidebar`, mirrored so that the bar stands on the
 * right, where the panel does. The panel draws no control for this; a host places one and gives it this.
 */
export const SIDE_PANEL_ICON = '<svg viewBox="0 0 24 24">'
  + '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="15" y1="3" x2="15" y2="21"/></svg>';

/**
 * diagram-js module providing a resizable, tabbed side panel.
 *
 * Usage (bpmn-js):
 *   new BpmnModeler({
 *     additionalModules: [ SidePanelModule ],
 *     sidePanel: { parent: '#side-panel' }
 *   });
 *   const sidePanel = modeler.get('sidePanel');
 *   const { body, footer } = sidePanel.addTab({ id: 'issues', label: 'Issues' });
 *   // fill `body`/`footer` with createSimpleEntry / createCollapsibleEntry / createSeparator entries
 */
export default {
  __init__: [ 'sidePanel' ],
  sidePanel: [ 'type', SidePanel ]
};

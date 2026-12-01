import {createApp, markRaw} from 'vue';
import { createPinia, PiniaVuePlugin  } from 'pinia'
import { definePreset } from '@openvue/themes';
import Nide from '@openvue/themes/nide';

//-------------PrimeVue Imports

import PrimeVue from "openvue/config";
import AutoComplete from 'openvue/autocomplete';
import Accordion from 'openvue/accordion';
import AccordionPanel from 'openvue/accordionpanel';
import AccordionHeader from 'openvue/accordionheader';
import AccordionContent from 'openvue/accordioncontent';
import Badge from 'openvue/badge';
import Button from 'openvue/button';
import DatePicker from 'openvue/datepicker';
import Card from 'openvue/card';
import Checkbox from 'openvue/checkbox';
import InputChips from 'openvue/inputchips';
import Column from 'openvue/column';
import ConfirmDialog from 'openvue/confirmdialog';
import ConfirmationService from 'openvue/confirmationservice';
import DataTable from 'openvue/datatable';
import DialogService from 'openvue/dialogservice'
import Divider from 'openvue/divider';
import Select from 'openvue/select';
import Editor from 'openvue/editor';
import FileUpload from 'openvue/fileupload';
import ToggleSwitch from 'openvue/toggleswitch';
import InputText from 'openvue/inputtext';
import InputNumber from 'openvue/inputnumber';
import Menu from 'openvue/menu';
import Message from 'openvue/message';
import Paginator from 'openvue/paginator';
import Panel from 'openvue/panel';
import Password from 'openvue/password';
import ProgressBar from 'openvue/progressbar';
import RadioButton from 'openvue/radiobutton';
import Ripple from 'openvue/ripple';
import Drawer from 'openvue/drawer';
import StyleClass from 'openvue/styleclass';
import Textarea from 'openvue/textarea';
import Toast from 'openvue/toast';
import ToastService from 'openvue/toastservice';
import Tag from 'openvue/tag';
import Tooltip from 'openvue/tooltip';
import TreeSelect from 'openvue/treeselect';
//-------------/PrimeVue Imports



//-------------APP
import App from './layouts/App.vue'
import router from './routes/router'

const app = createApp(App);

const pinia = createPinia();
pinia.use(({ store }) => {
    store.$router = markRaw(router)
});
app.use(pinia);
app.use(PiniaVuePlugin);
app.use(router);
//-------------/APP

// The CMS renders inside the shared vaahtwo admin layout, which already loads
// the canonical OpenVue stylesheet (build/index.css) with the `.app-dark` dark
// mode. The module app must register the SAME preset the admin uses — Nide plus
// the admin's density tokens (the core's `VaahPreset`) — using the correct
// `theme:` config shape (prefix / darkModeSelector / cssLayer). It is defined
// inline here (rather than imported from a separate theme file) so the module
// keeps the admin's theme without adding a file to the vaahvue submodule.
const DENSITY = {
    baseText: '1rem',
    controlHeight: '2.5714rem',
    rowHeight: '2.2857rem',
    gridStep: '0.5714rem',
};
const VAAH_OVERRIDES = {
    extend: {
        vaah: { density: { ...DENSITY } },
    },
    css: ({ dt }) => `
.p-button:not(.p-button-sm):not(.p-button-lg),
.p-inputtext {
    font-size: ${dt('vaah.density.baseText')};
    height: ${dt('vaah.density.controlHeight')};
}

.p-datatable {
    font-size: ${dt('vaah.density.baseText')};
}

.p-datatable .p-datatable-tbody tr {
    height: ${dt('vaah.density.rowHeight')};
}

.vc-dense {
    font-size: ${dt('vaah.density.baseText')};
}

.vc-dense .p-button,
.vc-dense .p-inputtext {
    font-size: ${dt('vaah.density.baseText')};
    height: ${dt('vaah.density.controlHeight')};
}

.vc-dense .p-datatable {
    font-size: ${dt('vaah.density.baseText')};
}

.vc-dense .p-datatable .p-datatable-tbody tr {
    height: ${dt('vaah.density.rowHeight')};
}
`,
};
const VaahPreset = definePreset(Nide, VAAH_OVERRIDES);
const THEME_OPTIONS = {
    prefix: 'p',
    darkModeSelector: '.app-dark',
    cssLayer: {
        name: 'openvue',
        order: 'reset, openvue',
    },
};
//-------------PrimeVue Use
app.use(PrimeVue, {
    ripple: true,
    theme: {
        preset: VaahPreset,
        options: THEME_OPTIONS,
    },
});
app.use(ConfirmationService);
app.use(ToastService);
app.use(DialogService);

app.directive('tooltip', Tooltip);
app.directive('ripple', Ripple);
app.directive('styleclass', StyleClass);

app.component('Accordion', Accordion);
app.component('AccordionPanel', AccordionPanel);
app.component('AccordionHeader', AccordionHeader);
app.component('AccordionContent', AccordionContent);
app.component('AutoComplete', AutoComplete);
app.component('Badge', Badge);
app.component('Button', Button);
app.component('DatePicker', DatePicker);
app.component('Card', Card);
app.component('Checkbox', Checkbox);
app.component('InputChips', InputChips);
app.component('Column', Column);
app.component('ConfirmDialog', ConfirmDialog);
app.component('DataTable', DataTable);
app.component('Divider', Divider);
app.component('Select', Select);
app.component('Editor', Editor);
app.component('FileUpload', FileUpload);
app.component('InputNumber', InputNumber);
app.component('ToggleSwitch', ToggleSwitch);
app.component('InputText', InputText);
app.component('Menu', Menu);
app.component('Message', Message);
app.component('Paginator', Paginator);
app.component('Panel', Panel);
app.component('Password', Password);
app.component('ProgressBar', ProgressBar);
app.component('RadioButton', RadioButton);
app.component('Drawer', Drawer);
app.component('Tag', Tag);
app.component('Textarea', Textarea);
app.component('Toast', Toast);
app.component('TreeSelect', TreeSelect);
//-------------/PrimeVue Use


app.mount('#appCms')


export { app }

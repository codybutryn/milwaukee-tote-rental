// Change the company name and main tote color here. Every page uses them.
const SITE = { name: 'Bubbler Totes', tote: '#e8402a' };

// Each page's logic extends Page: `state` holds what the visitor picked,
// and renderVals() returns everything the page's HTML shows.
class Page {
  constructor() { this.props = SITE; this.state = {}; }
  setState(change) { Object.assign(this.state, typeof change === 'function' ? change(this.state) : change); }
}

function startPage(Component) {
  Vue.createApp({
    setup() {
      const page = new Component();
      page.state = Vue.reactive(page.state);
      const values = Vue.computed(() => page.renderVals());
      Vue.onMounted(() => {
        page.componentDidMount?.();
        document.title = SITE.name + ' | ' + document.title;
      });
      return Object.fromEntries(Object.keys(values.value).map(key => [key, Vue.computed(() => values.value[key])]));
    },
  }).mount('#app');
}

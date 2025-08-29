import { unref, withCtx, createTextVNode, createVNode, resolveDynamicComponent, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderVNode } from "vue/server-renderer";
import { Head, Link } from "@inertiajs/vue3";
import { CheckCircleIcon, BoltIcon, ArrowRightIcon, PlayIcon, TagIcon, ChartBarIcon, UsersIcon, ShieldCheckIcon, DevicePhoneMobileIcon } from "@heroicons/vue/24/outline";
const _sfc_main = {
  __name: "Home",
  __ssrInlineRender: true,
  props: {
    canLogin: {
      type: Boolean
    },
    canRegister: {
      type: Boolean
    },
    laravelVersion: {
      type: String,
      required: true
    },
    phpVersion: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    const features = [
      {
        icon: CheckCircleIcon,
        title: "Smart Task Management",
        description: "Create, organize, and track your todos with intelligent priority levels and due date reminders."
      },
      {
        icon: TagIcon,
        title: "Advanced Categories",
        description: "Organize tasks with custom categories, tags, and drag-and-drop reordering for perfect workflow."
      },
      {
        icon: ChartBarIcon,
        title: "Productivity Analytics",
        description: "Track your progress with comprehensive dashboards and insights to boost your productivity."
      },
      {
        icon: UsersIcon,
        title: "Team Collaboration",
        description: "Role-based permissions and team features for seamless collaboration on shared projects."
      },
      {
        icon: ShieldCheckIcon,
        title: "Enterprise Security",
        description: "Advanced security with 2FA, CSRF protection, and enterprise-grade authentication."
      },
      {
        icon: DevicePhoneMobileIcon,
        title: "Mobile Responsive",
        description: "Beautiful, responsive design that works perfectly on all devices and screen sizes."
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "TodoApp - Smart Task Management" }, null, _parent));
      _push(`<div class="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100"><nav class="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-gray-200 z-50"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between items-center h-16"><div class="flex items-center space-x-2"><div class="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">`);
      _push(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-5 h-5 text-white" }, null, _parent));
      _push(`</div><span class="text-xl font-bold text-gray-900">TodoApp</span></div>`);
      if (__props.canLogin) {
        _push(`<div class="flex items-center space-x-4">`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("login"),
          class: "text-gray-600 hover:text-primary-600 font-medium transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Login `);
            } else {
              return [
                createTextVNode(" Login ")
              ];
            }
          }),
          _: 1
        }, _parent));
        if (__props.canRegister) {
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("register"),
            class: "bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Get Started `);
              } else {
                return [
                  createTextVNode(" Get Started ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></nav><section class="pt-20 pb-16 sm:pt-24 sm:pb-20"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center"><div class="mb-8"><span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800 mb-4">`);
      _push(ssrRenderComponent(unref(BoltIcon), { class: "w-4 h-4 mr-1" }, null, _parent));
      _push(` Powered by Laravel ${ssrInterpolate(__props.laravelVersion)} &amp; Vue 3 </span></div><h1 class="text-4xl sm:text-6xl font-bold text-gray-900 mb-6"><span class="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent"> Smart Task Management </span><br><span class="text-gray-800">Made Simple</span></h1><p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"> Transform your productivity with our intuitive todo app. Advanced features, beautiful design, and enterprise-grade security in one powerful platform. </p><div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">`);
      if (__props.canRegister) {
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("register"),
          class: "inline-flex items-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Start Free Today `);
              _push2(ssrRenderComponent(unref(ArrowRightIcon), { class: "w-5 h-5 ml-2" }, null, _parent2, _scopeId));
            } else {
              return [
                createTextVNode(" Start Free Today "),
                createVNode(unref(ArrowRightIcon), { class: "w-5 h-5 ml-2" })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("login"),
        class: "inline-flex items-center px-8 py-4 border-2 border-gray-300 hover:border-primary-600 text-gray-700 hover:text-primary-600 font-semibold rounded-xl transition-all duration-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(PlayIcon), { class: "w-5 h-5 mr-2" }, null, _parent2, _scopeId));
            _push2(` Live Demo `);
          } else {
            return [
              createVNode(unref(PlayIcon), { class: "w-5 h-5 mr-2" }),
              createTextVNode(" Live Demo ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="relative max-w-5xl mx-auto"><div class="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"><div class="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center space-x-2"><div class="w-3 h-3 bg-red-400 rounded-full"></div><div class="w-3 h-3 bg-yellow-400 rounded-full"></div><div class="w-3 h-3 bg-green-400 rounded-full"></div><div class="flex-1 text-center"><span class="text-sm text-gray-600">TodoApp Dashboard</span></div></div><div class="p-8"><div class="grid grid-cols-1 md:grid-cols-3 gap-6"><div class="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl"><h3 class="font-semibold text-blue-900 mb-2">Today&#39;s Tasks</h3><div class="text-3xl font-bold text-blue-600 mb-2">12</div><div class="text-sm text-blue-700">3 completed</div></div><div class="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl"><h3 class="font-semibold text-green-900 mb-2">Productivity</h3><div class="text-3xl font-bold text-green-600 mb-2">85%</div><div class="text-sm text-green-700">This week</div></div><div class="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl"><h3 class="font-semibold text-purple-900 mb-2">Categories</h3><div class="text-3xl font-bold text-purple-600 mb-2">6</div><div class="text-sm text-purple-700">Active projects</div></div></div></div></div></div></div></div></section><section class="py-20 bg-white"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16"><h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"> Everything You Need to Stay Productive </h2><p class="text-xl text-gray-600 max-w-3xl mx-auto"> Powerful features designed to help individuals and teams accomplish more with less effort. </p></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"><!--[-->`);
      ssrRenderList(features, (feature) => {
        _push(`<div class="bg-white p-8 rounded-2xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300 group"><div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-200 transition-colors">`);
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(feature.icon), { class: "w-6 h-6 text-primary-600" }, null), _parent);
        _push(`</div><h3 class="text-xl font-semibold text-gray-900 mb-3">${ssrInterpolate(feature.title)}</h3><p class="text-gray-600 leading-relaxed">${ssrInterpolate(feature.description)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-gradient-to-br from-gray-900 to-gray-800"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 class="text-3xl sm:text-4xl font-bold text-white mb-6"> Ready to Transform Your Productivity? </h2><p class="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"> Join thousands of users who have already discovered the power of smart task management. </p><div class="flex flex-col sm:flex-row gap-4 justify-center items-center">`);
      if (__props.canRegister) {
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("register"),
          class: "inline-flex items-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Start Your Free Account `);
              _push2(ssrRenderComponent(unref(ArrowRightIcon), { class: "w-5 h-5 ml-2" }, null, _parent2, _scopeId));
            } else {
              return [
                createTextVNode(" Start Your Free Account "),
                createVNode(unref(ArrowRightIcon), { class: "w-5 h-5 ml-2" })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("login"),
        class: "inline-flex items-center px-8 py-4 border-2 border-gray-400 hover:border-white text-gray-300 hover:text-white font-semibold rounded-xl transition-all duration-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Try Demo Account `);
          } else {
            return [
              createTextVNode(" Try Demo Account ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><p class="text-sm text-gray-400 mt-6"> No credit card required • Free forever plan available </p></div></section><footer class="bg-gray-900 border-t border-gray-800"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"><div class="flex flex-col md:flex-row justify-between items-center"><div class="flex items-center space-x-2 mb-4 md:mb-0"><div class="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">`);
      _push(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-5 h-5 text-white" }, null, _parent));
      _push(`</div><span class="text-xl font-bold text-white">TodoApp</span></div><div class="text-gray-400 text-sm"> Built with ❤️ using Laravel ${ssrInterpolate(__props.laravelVersion)} &amp; PHP ${ssrInterpolate(__props.phpVersion)}</div></div><div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm"> © 2024 TodoApp. All rights reserved. Made with Vue.js, TailwindCSS &amp; Inertia.js </div></div></footer></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Home.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};

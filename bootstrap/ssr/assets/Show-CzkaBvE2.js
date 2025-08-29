import { ref, computed, unref, withCtx, createVNode, createTextVNode, createBlock, createCommentVNode, toDisplayString, openBlock, withDirectives, vModelText, vModelSelect, Fragment, renderList, vShow, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-8TbwyeTu.js";
import { Head, Link, router } from "@inertiajs/vue3";
import { ChartBarIcon, MagnifyingGlassIcon, FunnelIcon, CalendarIcon, ExclamationTriangleIcon, TagIcon, PencilIcon, TrashIcon, FolderIcon, PlusIcon, ArrowLeftIcon } from "@heroicons/vue/24/outline";
import { CheckCircleIcon } from "@heroicons/vue/24/solid";
import "./ApplicationLogo-B2173abF.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Show",
  __ssrInlineRender: true,
  props: {
    category: Object,
    todos: Object,
    stats: Object
  },
  setup(__props) {
    const props = __props;
    const showFilters = ref(false);
    const searchQuery = ref("");
    const statusFilter = ref("");
    const priorityFilter = ref("");
    const filteredTodos = computed(() => {
      var _a;
      if (!((_a = props.todos) == null ? void 0 : _a.data)) return [];
      let filtered = props.todos.data;
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase();
        filtered = filtered.filter(
          (todo) => todo.title.toLowerCase().includes(query) || todo.description && todo.description.toLowerCase().includes(query)
        );
      }
      if (statusFilter.value) {
        if (statusFilter.value === "completed") {
          filtered = filtered.filter((todo) => todo.is_completed);
        } else if (statusFilter.value === "pending") {
          filtered = filtered.filter((todo) => !todo.is_completed);
        } else if (statusFilter.value === "overdue") {
          filtered = filtered.filter((todo) => !todo.is_completed && todo.due_date && new Date(todo.due_date) < /* @__PURE__ */ new Date());
        }
      }
      if (priorityFilter.value) {
        filtered = filtered.filter((todo) => todo.priority === priorityFilter.value);
      }
      return filtered;
    });
    const deleteCategory = () => {
      if (confirm(`Are you sure you want to delete the category "${props.category.name}"? Associated todos will be moved to uncategorized.`)) {
        router.delete(route("categories.destroy", props.category.id), {
          onSuccess: () => {
            router.visit(route("categories.index"));
          }
        });
      }
    };
    const toggleTodo = (todo) => {
      router.post(route("todos.toggle", todo.id), {}, {
        preserveScroll: true
      });
    };
    const deleteTodo = (todo) => {
      if (confirm("Are you sure you want to delete this todo?")) {
        router.delete(route("todos.destroy", todo.id), {
          preserveScroll: true
        });
      }
    };
    const getPriorityColor = (priority) => {
      const colors = {
        high: "text-red-600 bg-red-100",
        medium: "text-yellow-600 bg-yellow-100",
        low: "text-green-600 bg-green-100"
      };
      return colors[priority] || "text-gray-600 bg-gray-100";
    };
    const isOverdue = (todo) => {
      return todo.due_date && new Date(todo.due_date) < /* @__PURE__ */ new Date() && !todo.is_completed;
    };
    const isDueToday = (todo) => {
      if (!todo.due_date) return false;
      const today = (/* @__PURE__ */ new Date()).toDateString();
      return new Date(todo.due_date).toDateString() === today;
    };
    const formatDate = (dateString) => {
      if (!dateString) return "";
      return new Date(dateString).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
      });
    };
    const clearFilters = () => {
      searchQuery.value = "";
      statusFilter.value = "";
      priorityFilter.value = "";
    };
    const priorities = {
      high: "High Priority",
      medium: "Medium Priority",
      low: "Low Priority"
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), {
        title: `Category: ${__props.category.name}`
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between"${_scopeId}><div class="flex items-center space-x-4"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("categories.index"),
              class: "text-gray-500 hover:text-gray-700 transition-colors"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(unref(ArrowLeftIcon), { class: "w-5 h-5" }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(unref(ArrowLeftIcon), { class: "w-5 h-5" })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="flex items-center space-x-3"${_scopeId}><div style="${ssrRenderStyle({ backgroundColor: __props.category.color })}" class="w-6 h-6 rounded-full"${_scopeId}></div><div${_scopeId}><h2 class="text-xl font-semibold leading-tight text-gray-800"${_scopeId}>${ssrInterpolate(__props.category.name)}</h2>`);
            if (__props.category.description) {
              _push2(`<p class="text-sm text-gray-600 mt-1"${_scopeId}>${ssrInterpolate(__props.category.description)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div><div class="flex items-center space-x-3"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("todos.create", { category_id: __props.category.id }),
              class: "inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(unref(PlusIcon), { class: "w-4 h-4 mr-2" }, null, _parent3, _scopeId2));
                  _push3(` Add Todo `);
                } else {
                  return [
                    createVNode(unref(PlusIcon), { class: "w-4 h-4 mr-2" }),
                    createTextVNode(" Add Todo ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("categories.edit", __props.category.id),
              class: "inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(unref(PencilIcon), { class: "w-4 h-4 mr-2" }, null, _parent3, _scopeId2));
                  _push3(` Edit `);
                } else {
                  return [
                    createVNode(unref(PencilIcon), { class: "w-4 h-4 mr-2" }),
                    createTextVNode(" Edit ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<button class="inline-flex items-center px-3 py-2 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(TrashIcon), { class: "w-4 h-4 mr-2" }, null, _parent2, _scopeId));
            _push2(` Delete </button></div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between" }, [
                createVNode("div", { class: "flex items-center space-x-4" }, [
                  createVNode(unref(Link), {
                    href: _ctx.route("categories.index"),
                    class: "text-gray-500 hover:text-gray-700 transition-colors"
                  }, {
                    default: withCtx(() => [
                      createVNode(unref(ArrowLeftIcon), { class: "w-5 h-5" })
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode("div", { class: "flex items-center space-x-3" }, [
                    createVNode("div", {
                      style: { backgroundColor: __props.category.color },
                      class: "w-6 h-6 rounded-full"
                    }, null, 4),
                    createVNode("div", null, [
                      createVNode("h2", { class: "text-xl font-semibold leading-tight text-gray-800" }, toDisplayString(__props.category.name), 1),
                      __props.category.description ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "text-sm text-gray-600 mt-1"
                      }, toDisplayString(__props.category.description), 1)) : createCommentVNode("", true)
                    ])
                  ])
                ]),
                createVNode("div", { class: "flex items-center space-x-3" }, [
                  createVNode(unref(Link), {
                    href: _ctx.route("todos.create", { category_id: __props.category.id }),
                    class: "inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  }, {
                    default: withCtx(() => [
                      createVNode(unref(PlusIcon), { class: "w-4 h-4 mr-2" }),
                      createTextVNode(" Add Todo ")
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode(unref(Link), {
                    href: _ctx.route("categories.edit", __props.category.id),
                    class: "inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  }, {
                    default: withCtx(() => [
                      createVNode(unref(PencilIcon), { class: "w-4 h-4 mr-2" }),
                      createTextVNode(" Edit ")
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode("button", {
                    onClick: deleteCategory,
                    class: "inline-flex items-center px-3 py-2 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  }, [
                    createVNode(unref(TrashIcon), { class: "w-4 h-4 mr-2" }),
                    createTextVNode(" Delete ")
                  ])
                ])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="py-12"${_scopeId}><div class="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><div class="flex items-center justify-between mb-6"${_scopeId}><h3 class="text-lg font-medium text-gray-900"${_scopeId}>Category Overview</h3>`);
            _push2(ssrRenderComponent(unref(ChartBarIcon), { class: "w-5 h-5 text-gray-400" }, null, _parent2, _scopeId));
            _push2(`</div><div class="grid grid-cols-1 md:grid-cols-4 gap-6"${_scopeId}><div class="text-center"${_scopeId}><div class="text-2xl font-bold text-gray-900"${_scopeId}>${ssrInterpolate(__props.stats.total_todos)}</div><div class="text-sm text-gray-600"${_scopeId}>Total Todos</div></div><div class="text-center"${_scopeId}><div class="text-2xl font-bold text-green-600"${_scopeId}>${ssrInterpolate(__props.stats.completed_todos)}</div><div class="text-sm text-gray-600"${_scopeId}>Completed</div></div><div class="text-center"${_scopeId}><div class="text-2xl font-bold text-blue-600"${_scopeId}>${ssrInterpolate(__props.stats.pending_todos)}</div><div class="text-sm text-gray-600"${_scopeId}>Pending</div></div><div class="text-center"${_scopeId}><div class="text-2xl font-bold text-red-600"${_scopeId}>${ssrInterpolate(__props.stats.overdue_todos)}</div><div class="text-sm text-gray-600"${_scopeId}>Overdue</div></div></div>`);
            if (__props.stats.total_todos > 0) {
              _push2(`<div class="mt-6"${_scopeId}><div class="flex justify-between items-center mb-2"${_scopeId}><span class="text-sm text-gray-600"${_scopeId}>Completion Progress</span><span class="text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(Math.round(__props.stats.completed_todos / __props.stats.total_todos * 100))}% </span></div><div class="w-full bg-gray-200 rounded-full h-3"${_scopeId}><div style="${ssrRenderStyle({
                width: `${__props.stats.completed_todos / __props.stats.total_todos * 100}%`,
                backgroundColor: __props.category.color
              })}" class="h-3 rounded-full transition-all duration-300"${_scopeId}></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><div class="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0"${_scopeId}><div class="flex-1 max-w-lg"${_scopeId}><div class="relative"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(MagnifyingGlassIcon), { class: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" }, null, _parent2, _scopeId));
            _push2(`<input${ssrRenderAttr("value", searchQuery.value)} type="text" placeholder="Search todos in this category..." class="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"${_scopeId}></div></div><button class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(FunnelIcon), { class: "w-4 h-4 mr-2" }, null, _parent2, _scopeId));
            _push2(` Filters </button></div><div style="${ssrRenderStyle(showFilters.value ? null : { display: "none" })}" class="mt-4 pt-4 border-t border-gray-200"${_scopeId}><div class="grid grid-cols-1 md:grid-cols-3 gap-4"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Status</label><select class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(statusFilter.value) ? ssrLooseContain(statusFilter.value, "") : ssrLooseEqual(statusFilter.value, "")) ? " selected" : ""}${_scopeId}>All</option><option value="pending"${ssrIncludeBooleanAttr(Array.isArray(statusFilter.value) ? ssrLooseContain(statusFilter.value, "pending") : ssrLooseEqual(statusFilter.value, "pending")) ? " selected" : ""}${_scopeId}>Pending</option><option value="completed"${ssrIncludeBooleanAttr(Array.isArray(statusFilter.value) ? ssrLooseContain(statusFilter.value, "completed") : ssrLooseEqual(statusFilter.value, "completed")) ? " selected" : ""}${_scopeId}>Completed</option><option value="overdue"${ssrIncludeBooleanAttr(Array.isArray(statusFilter.value) ? ssrLooseContain(statusFilter.value, "overdue") : ssrLooseEqual(statusFilter.value, "overdue")) ? " selected" : ""}${_scopeId}>Overdue</option></select></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Priority</label><select class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(priorityFilter.value) ? ssrLooseContain(priorityFilter.value, "") : ssrLooseEqual(priorityFilter.value, "")) ? " selected" : ""}${_scopeId}>All Priorities</option><!--[-->`);
            ssrRenderList(priorities, (label, value) => {
              _push2(`<option${ssrRenderAttr("value", value)}${ssrIncludeBooleanAttr(Array.isArray(priorityFilter.value) ? ssrLooseContain(priorityFilter.value, value) : ssrLooseEqual(priorityFilter.value, value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(label)}</option>`);
            });
            _push2(`<!--]--></select></div><div class="flex items-end"${_scopeId}><button class="text-sm text-gray-600 hover:text-gray-900"${_scopeId}> Clear filters </button></div></div></div></div><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg"${_scopeId}>`);
            if (filteredTodos.value.length > 0) {
              _push2(`<div${_scopeId}><div class="px-6 py-3 border-b border-gray-200 bg-gray-50"${_scopeId}><h3 class="text-sm font-medium text-gray-900"${_scopeId}> Todos in ${ssrInterpolate(__props.category.name)} (${ssrInterpolate(filteredTodos.value.length)}) </h3></div><div class="divide-y divide-gray-200"${_scopeId}><!--[-->`);
              ssrRenderList(filteredTodos.value, (todo) => {
                _push2(`<div class="px-6 py-4 hover:bg-gray-50"${_scopeId}><div class="flex items-start space-x-4"${_scopeId}><button class="mt-1 flex-shrink-0"${_scopeId}>`);
                if (todo.is_completed) {
                  _push2(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-5 h-5 text-green-600" }, null, _parent2, _scopeId));
                } else {
                  _push2(`<div class="w-5 h-5 border-2 border-gray-300 rounded-full hover:border-primary-500 transition-colors"${_scopeId}></div>`);
                }
                _push2(`</button><div class="flex-1 min-w-0"${_scopeId}><div class="flex items-start justify-between"${_scopeId}><div class="flex-1"${_scopeId}><h3 class="${ssrRenderClass(["text-sm font-medium", todo.is_completed ? "line-through text-gray-500" : "text-gray-900"])}"${_scopeId}>${ssrInterpolate(todo.title)}</h3>`);
                if (todo.description) {
                  _push2(`<p class="${ssrRenderClass(["text-sm mt-1", todo.is_completed ? "line-through text-gray-400" : "text-gray-600"])}"${_scopeId}>${ssrInterpolate(todo.description)}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<div class="flex items-center space-x-4 mt-2"${_scopeId}><span class="${ssrRenderClass(["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(todo.priority)])}"${_scopeId}>${ssrInterpolate(priorities[todo.priority])}</span>`);
                if (todo.due_date) {
                  _push2(`<span class="${ssrRenderClass(["inline-flex items-center text-xs", isOverdue(todo) ? "text-red-600" : isDueToday(todo) ? "text-yellow-600" : "text-gray-500"])}"${_scopeId}>`);
                  _push2(ssrRenderComponent(unref(CalendarIcon), { class: "w-3 h-3 mr-1" }, null, _parent2, _scopeId));
                  _push2(` ${ssrInterpolate(formatDate(todo.due_date))} `);
                  if (isOverdue(todo)) {
                    _push2(ssrRenderComponent(unref(ExclamationTriangleIcon), { class: "w-3 h-3 ml-1" }, null, _parent2, _scopeId));
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</span>`);
                } else {
                  _push2(`<!---->`);
                }
                if (todo.tags && todo.tags.length > 0) {
                  _push2(`<div class="flex items-center space-x-1"${_scopeId}>`);
                  _push2(ssrRenderComponent(unref(TagIcon), { class: "w-3 h-3 text-gray-400" }, null, _parent2, _scopeId));
                  _push2(`<div class="flex space-x-1"${_scopeId}><!--[-->`);
                  ssrRenderList(todo.tags.slice(0, 3), (tag) => {
                    _push2(`<span class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"${_scopeId}>${ssrInterpolate(tag)}</span>`);
                  });
                  _push2(`<!--]-->`);
                  if (todo.tags.length > 3) {
                    _push2(`<span class="text-xs text-gray-500"${_scopeId}> +${ssrInterpolate(todo.tags.length - 3)} more </span>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div></div><div class="flex items-center space-x-2 ml-4"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("todos.edit", todo.id),
                  class: "text-gray-400 hover:text-primary-600"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(unref(PencilIcon), { class: "w-4 h-4" }, null, _parent3, _scopeId2));
                    } else {
                      return [
                        createVNode(unref(PencilIcon), { class: "w-4 h-4" })
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`<button class="text-gray-400 hover:text-red-600"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(TrashIcon), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                _push2(`</button></div></div></div></div></div>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<div class="px-6 py-12 text-center"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(FolderIcon), { class: "w-12 h-12 mx-auto text-gray-300 mb-4" }, null, _parent2, _scopeId));
              _push2(`<h3 class="text-lg font-medium text-gray-900 mb-2"${_scopeId}>${ssrInterpolate(searchQuery.value || statusFilter.value || priorityFilter.value ? "No matching todos found" : "No todos in this category")}</h3><p class="text-gray-500 mb-6"${_scopeId}>${ssrInterpolate(searchQuery.value || statusFilter.value || priorityFilter.value ? "Try adjusting your filters to see more results." : "Get started by creating your first todo in this category.")}</p><div class="flex justify-center space-x-3"${_scopeId}>`);
              if (searchQuery.value || statusFilter.value || priorityFilter.value) {
                _push2(`<button class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"${_scopeId}> Clear Filters </button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("todos.create", { category_id: __props.category.id }),
                class: "inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(unref(PlusIcon), { class: "w-4 h-4 mr-2" }, null, _parent3, _scopeId2));
                    _push3(` Create Todo `);
                  } else {
                    return [
                      createVNode(unref(PlusIcon), { class: "w-4 h-4 mr-2" }),
                      createTextVNode(" Create Todo ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div>`);
            }
            _push2(`</div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-12" }, [
                createVNode("div", { class: "max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6" }, [
                  createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6" }, [
                    createVNode("div", { class: "flex items-center justify-between mb-6" }, [
                      createVNode("h3", { class: "text-lg font-medium text-gray-900" }, "Category Overview"),
                      createVNode(unref(ChartBarIcon), { class: "w-5 h-5 text-gray-400" })
                    ]),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-4 gap-6" }, [
                      createVNode("div", { class: "text-center" }, [
                        createVNode("div", { class: "text-2xl font-bold text-gray-900" }, toDisplayString(__props.stats.total_todos), 1),
                        createVNode("div", { class: "text-sm text-gray-600" }, "Total Todos")
                      ]),
                      createVNode("div", { class: "text-center" }, [
                        createVNode("div", { class: "text-2xl font-bold text-green-600" }, toDisplayString(__props.stats.completed_todos), 1),
                        createVNode("div", { class: "text-sm text-gray-600" }, "Completed")
                      ]),
                      createVNode("div", { class: "text-center" }, [
                        createVNode("div", { class: "text-2xl font-bold text-blue-600" }, toDisplayString(__props.stats.pending_todos), 1),
                        createVNode("div", { class: "text-sm text-gray-600" }, "Pending")
                      ]),
                      createVNode("div", { class: "text-center" }, [
                        createVNode("div", { class: "text-2xl font-bold text-red-600" }, toDisplayString(__props.stats.overdue_todos), 1),
                        createVNode("div", { class: "text-sm text-gray-600" }, "Overdue")
                      ])
                    ]),
                    __props.stats.total_todos > 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mt-6"
                    }, [
                      createVNode("div", { class: "flex justify-between items-center mb-2" }, [
                        createVNode("span", { class: "text-sm text-gray-600" }, "Completion Progress"),
                        createVNode("span", { class: "text-sm font-medium text-gray-900" }, toDisplayString(Math.round(__props.stats.completed_todos / __props.stats.total_todos * 100)) + "% ", 1)
                      ]),
                      createVNode("div", { class: "w-full bg-gray-200 rounded-full h-3" }, [
                        createVNode("div", {
                          style: {
                            width: `${__props.stats.completed_todos / __props.stats.total_todos * 100}%`,
                            backgroundColor: __props.category.color
                          },
                          class: "h-3 rounded-full transition-all duration-300"
                        }, null, 4)
                      ])
                    ])) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6" }, [
                    createVNode("div", { class: "flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0" }, [
                      createVNode("div", { class: "flex-1 max-w-lg" }, [
                        createVNode("div", { class: "relative" }, [
                          createVNode(unref(MagnifyingGlassIcon), { class: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" }),
                          withDirectives(createVNode("input", {
                            "onUpdate:modelValue": ($event) => searchQuery.value = $event,
                            type: "text",
                            placeholder: "Search todos in this category...",
                            class: "pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, searchQuery.value]
                          ])
                        ])
                      ]),
                      createVNode("button", {
                        onClick: ($event) => showFilters.value = !showFilters.value,
                        class: "inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                      }, [
                        createVNode(unref(FunnelIcon), { class: "w-4 h-4 mr-2" }),
                        createTextVNode(" Filters ")
                      ], 8, ["onClick"])
                    ]),
                    withDirectives(createVNode("div", { class: "mt-4 pt-4 border-t border-gray-200" }, [
                      createVNode("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4" }, [
                        createVNode("div", null, [
                          createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Status"),
                          withDirectives(createVNode("select", {
                            "onUpdate:modelValue": ($event) => statusFilter.value = $event,
                            class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                          }, [
                            createVNode("option", { value: "" }, "All"),
                            createVNode("option", { value: "pending" }, "Pending"),
                            createVNode("option", { value: "completed" }, "Completed"),
                            createVNode("option", { value: "overdue" }, "Overdue")
                          ], 8, ["onUpdate:modelValue"]), [
                            [vModelSelect, statusFilter.value]
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Priority"),
                          withDirectives(createVNode("select", {
                            "onUpdate:modelValue": ($event) => priorityFilter.value = $event,
                            class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                          }, [
                            createVNode("option", { value: "" }, "All Priorities"),
                            (openBlock(), createBlock(Fragment, null, renderList(priorities, (label, value) => {
                              return createVNode("option", {
                                key: value,
                                value
                              }, toDisplayString(label), 9, ["value"]);
                            }), 64))
                          ], 8, ["onUpdate:modelValue"]), [
                            [vModelSelect, priorityFilter.value]
                          ])
                        ]),
                        createVNode("div", { class: "flex items-end" }, [
                          createVNode("button", {
                            onClick: clearFilters,
                            class: "text-sm text-gray-600 hover:text-gray-900"
                          }, " Clear filters ")
                        ])
                      ])
                    ], 512), [
                      [vShow, showFilters.value]
                    ])
                  ]),
                  createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg" }, [
                    filteredTodos.value.length > 0 ? (openBlock(), createBlock("div", { key: 0 }, [
                      createVNode("div", { class: "px-6 py-3 border-b border-gray-200 bg-gray-50" }, [
                        createVNode("h3", { class: "text-sm font-medium text-gray-900" }, " Todos in " + toDisplayString(__props.category.name) + " (" + toDisplayString(filteredTodos.value.length) + ") ", 1)
                      ]),
                      createVNode("div", { class: "divide-y divide-gray-200" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(filteredTodos.value, (todo) => {
                          return openBlock(), createBlock("div", {
                            key: todo.id,
                            class: "px-6 py-4 hover:bg-gray-50"
                          }, [
                            createVNode("div", { class: "flex items-start space-x-4" }, [
                              createVNode("button", {
                                onClick: ($event) => toggleTodo(todo),
                                class: "mt-1 flex-shrink-0"
                              }, [
                                todo.is_completed ? (openBlock(), createBlock(unref(CheckCircleIcon), {
                                  key: 0,
                                  class: "w-5 h-5 text-green-600"
                                })) : (openBlock(), createBlock("div", {
                                  key: 1,
                                  class: "w-5 h-5 border-2 border-gray-300 rounded-full hover:border-primary-500 transition-colors"
                                }))
                              ], 8, ["onClick"]),
                              createVNode("div", { class: "flex-1 min-w-0" }, [
                                createVNode("div", { class: "flex items-start justify-between" }, [
                                  createVNode("div", { class: "flex-1" }, [
                                    createVNode("h3", {
                                      class: ["text-sm font-medium", todo.is_completed ? "line-through text-gray-500" : "text-gray-900"]
                                    }, toDisplayString(todo.title), 3),
                                    todo.description ? (openBlock(), createBlock("p", {
                                      key: 0,
                                      class: ["text-sm mt-1", todo.is_completed ? "line-through text-gray-400" : "text-gray-600"]
                                    }, toDisplayString(todo.description), 3)) : createCommentVNode("", true),
                                    createVNode("div", { class: "flex items-center space-x-4 mt-2" }, [
                                      createVNode("span", {
                                        class: ["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(todo.priority)]
                                      }, toDisplayString(priorities[todo.priority]), 3),
                                      todo.due_date ? (openBlock(), createBlock("span", {
                                        key: 0,
                                        class: ["inline-flex items-center text-xs", isOverdue(todo) ? "text-red-600" : isDueToday(todo) ? "text-yellow-600" : "text-gray-500"]
                                      }, [
                                        createVNode(unref(CalendarIcon), { class: "w-3 h-3 mr-1" }),
                                        createTextVNode(" " + toDisplayString(formatDate(todo.due_date)) + " ", 1),
                                        isOverdue(todo) ? (openBlock(), createBlock(unref(ExclamationTriangleIcon), {
                                          key: 0,
                                          class: "w-3 h-3 ml-1"
                                        })) : createCommentVNode("", true)
                                      ], 2)) : createCommentVNode("", true),
                                      todo.tags && todo.tags.length > 0 ? (openBlock(), createBlock("div", {
                                        key: 1,
                                        class: "flex items-center space-x-1"
                                      }, [
                                        createVNode(unref(TagIcon), { class: "w-3 h-3 text-gray-400" }),
                                        createVNode("div", { class: "flex space-x-1" }, [
                                          (openBlock(true), createBlock(Fragment, null, renderList(todo.tags.slice(0, 3), (tag) => {
                                            return openBlock(), createBlock("span", {
                                              key: tag,
                                              class: "inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
                                            }, toDisplayString(tag), 1);
                                          }), 128)),
                                          todo.tags.length > 3 ? (openBlock(), createBlock("span", {
                                            key: 0,
                                            class: "text-xs text-gray-500"
                                          }, " +" + toDisplayString(todo.tags.length - 3) + " more ", 1)) : createCommentVNode("", true)
                                        ])
                                      ])) : createCommentVNode("", true)
                                    ])
                                  ]),
                                  createVNode("div", { class: "flex items-center space-x-2 ml-4" }, [
                                    createVNode(unref(Link), {
                                      href: _ctx.route("todos.edit", todo.id),
                                      class: "text-gray-400 hover:text-primary-600"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(unref(PencilIcon), { class: "w-4 h-4" })
                                      ]),
                                      _: 2
                                    }, 1032, ["href"]),
                                    createVNode("button", {
                                      onClick: ($event) => deleteTodo(todo),
                                      class: "text-gray-400 hover:text-red-600"
                                    }, [
                                      createVNode(unref(TrashIcon), { class: "w-4 h-4" })
                                    ], 8, ["onClick"])
                                  ])
                                ])
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "px-6 py-12 text-center"
                    }, [
                      createVNode(unref(FolderIcon), { class: "w-12 h-12 mx-auto text-gray-300 mb-4" }),
                      createVNode("h3", { class: "text-lg font-medium text-gray-900 mb-2" }, toDisplayString(searchQuery.value || statusFilter.value || priorityFilter.value ? "No matching todos found" : "No todos in this category"), 1),
                      createVNode("p", { class: "text-gray-500 mb-6" }, toDisplayString(searchQuery.value || statusFilter.value || priorityFilter.value ? "Try adjusting your filters to see more results." : "Get started by creating your first todo in this category."), 1),
                      createVNode("div", { class: "flex justify-center space-x-3" }, [
                        searchQuery.value || statusFilter.value || priorityFilter.value ? (openBlock(), createBlock("button", {
                          key: 0,
                          onClick: clearFilters,
                          class: "inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                        }, " Clear Filters ")) : createCommentVNode("", true),
                        createVNode(unref(Link), {
                          href: _ctx.route("todos.create", { category_id: __props.category.id }),
                          class: "inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300"
                        }, {
                          default: withCtx(() => [
                            createVNode(unref(PlusIcon), { class: "w-4 h-4 mr-2" }),
                            createTextVNode(" Create Todo ")
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ])
                    ]))
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Categories/Show.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};

import { ref, watch, computed, unref, withCtx, createVNode, createTextVNode, withDirectives, withKeys, vModelText, createBlock, createCommentVNode, openBlock, toDisplayString, vModelSelect, Fragment, renderList, vShow, vModelCheckbox, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-8TbwyeTu.js";
import { useForm, Head, Link, router } from "@inertiajs/vue3";
import { MagnifyingGlassIcon, FunnelIcon, CheckIcon, ClockIcon, TrashIcon, CalendarIcon, ExclamationTriangleIcon, TagIcon, PencilIcon, PlusIcon } from "@heroicons/vue/24/outline";
import { CheckCircleIcon } from "@heroicons/vue/24/solid";
import "./ApplicationLogo-B2173abF.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Index",
  __ssrInlineRender: true,
  props: {
    todos: Object,
    categories: Array,
    stats: Object,
    filters: Object,
    priorities: Object
  },
  setup(__props) {
    const props = __props;
    const filterForm = useForm({
      search: props.filters.search || "",
      status: props.filters.status || "",
      priority: props.filters.priority || "",
      category_id: props.filters.category_id || "",
      sort_by: props.filters.sort_by || "created_at",
      sort_order: props.filters.sort_order || "desc"
    });
    const selectedTodos = ref([]);
    const showFilters = ref(false);
    const toggleTodo = (todo) => {
      router.post(route("todos.toggle", todo.id), {}, {
        preserveScroll: true,
        onSuccess: () => {
          selectedTodos.value = selectedTodos.value.filter((id) => id !== todo.id);
        }
      });
    };
    const deleteTodo = (todo) => {
      if (confirm("Are you sure you want to delete this todo?")) {
        router.delete(route("todos.destroy", todo.id), {
          preserveScroll: true,
          onSuccess: () => {
            selectedTodos.value = selectedTodos.value.filter((id) => id !== todo.id);
          }
        });
      }
    };
    const bulkDelete = () => {
      if (selectedTodos.value.length === 0) return;
      if (confirm(`Are you sure you want to delete ${selectedTodos.value.length} selected todos?`)) {
        router.post(route("todos.bulk"), {
          action: "delete",
          todo_ids: selectedTodos.value
        }, {
          preserveScroll: true,
          onSuccess: () => {
            selectedTodos.value = [];
          }
        });
      }
    };
    const bulkComplete = () => {
      if (selectedTodos.value.length === 0) return;
      router.post(route("todos.bulk"), {
        action: "complete",
        todo_ids: selectedTodos.value
      }, {
        preserveScroll: true,
        onSuccess: () => {
          selectedTodos.value = [];
        }
      });
    };
    const bulkIncomplete = () => {
      if (selectedTodos.value.length === 0) return;
      router.post(route("todos.bulk"), {
        action: "incomplete",
        todo_ids: selectedTodos.value
      }, {
        preserveScroll: true,
        onSuccess: () => {
          selectedTodos.value = [];
        }
      });
    };
    const toggleSelectAll = () => {
      if (selectedTodos.value.length === props.todos.data.length) {
        selectedTodos.value = [];
      } else {
        selectedTodos.value = props.todos.data.map((todo) => todo.id);
      }
    };
    const applyFilters = () => {
      filterForm.get(route("todos.index"), {
        preserveState: true,
        preserveScroll: true
      });
    };
    watch(() => filterForm.search, (value) => {
      if (value === "") {
        applyFilters();
      }
    });
    const clearFilters = () => {
      filterForm.reset();
      applyFilters();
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
    const allSelected = computed(() => {
      return props.todos.data.length > 0 && selectedTodos.value.length === props.todos.data.length;
    });
    const someSelected = computed(() => {
      return selectedTodos.value.length > 0 && selectedTodos.value.length < props.todos.data.length;
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Todos" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-between items-center"${_scopeId}><div${_scopeId}><h2 class="text-xl font-semibold leading-tight text-gray-800"${_scopeId}> Todos </h2><p class="text-sm text-gray-600 mt-1"${_scopeId}>${ssrInterpolate(__props.stats.total_todos)} total, ${ssrInterpolate(__props.stats.completed_todos)} completed, ${ssrInterpolate(__props.stats.pending_todos)} pending </p></div>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("todos.create"),
              class: "inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300 disabled:opacity-25 transition ease-in-out duration-150"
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
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex justify-between items-center" }, [
                createVNode("div", null, [
                  createVNode("h2", { class: "text-xl font-semibold leading-tight text-gray-800" }, " Todos "),
                  createVNode("p", { class: "text-sm text-gray-600 mt-1" }, toDisplayString(__props.stats.total_todos) + " total, " + toDisplayString(__props.stats.completed_todos) + " completed, " + toDisplayString(__props.stats.pending_todos) + " pending ", 1)
                ]),
                createVNode(unref(Link), {
                  href: _ctx.route("todos.create"),
                  class: "inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300 disabled:opacity-25 transition ease-in-out duration-150"
                }, {
                  default: withCtx(() => [
                    createVNode(unref(PlusIcon), { class: "w-4 h-4 mr-2" }),
                    createTextVNode(" Add Todo ")
                  ]),
                  _: 1
                }, 8, ["href"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="py-12"${_scopeId}><div class="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><div class="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0"${_scopeId}><div class="flex-1 max-w-lg"${_scopeId}><div class="relative"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(MagnifyingGlassIcon), { class: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" }, null, _parent2, _scopeId));
            _push2(`<input${ssrRenderAttr("value", unref(filterForm).search)} type="text" placeholder="Search todos..." class="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"${_scopeId}></div></div><div class="flex items-center space-x-3"${_scopeId}><button class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(FunnelIcon), { class: "w-4 h-4 mr-2" }, null, _parent2, _scopeId));
            _push2(` Filters </button>`);
            if (selectedTodos.value.length > 0) {
              _push2(`<div class="flex items-center space-x-2"${_scopeId}><span class="text-sm text-gray-600"${_scopeId}>${ssrInterpolate(selectedTodos.value.length)} selected</span><button class="inline-flex items-center px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded hover:bg-green-200"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(CheckIcon), { class: "w-3 h-3 mr-1" }, null, _parent2, _scopeId));
              _push2(` Complete </button><button class="inline-flex items-center px-2 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded hover:bg-blue-200"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(ClockIcon), { class: "w-3 h-3 mr-1" }, null, _parent2, _scopeId));
              _push2(` Reopen </button><button class="inline-flex items-center px-2 py-1 text-xs font-medium text-red-700 bg-red-100 rounded hover:bg-red-200"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(TrashIcon), { class: "w-3 h-3 mr-1" }, null, _parent2, _scopeId));
              _push2(` Delete </button></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div style="${ssrRenderStyle(showFilters.value ? null : { display: "none" })}" class="mt-4 pt-4 border-t border-gray-200"${_scopeId}><div class="grid grid-cols-1 md:grid-cols-4 gap-4"${_scopeId}><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Status</label><select class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).status) ? ssrLooseContain(unref(filterForm).status, "") : ssrLooseEqual(unref(filterForm).status, "")) ? " selected" : ""}${_scopeId}>All</option><option value="pending"${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).status) ? ssrLooseContain(unref(filterForm).status, "pending") : ssrLooseEqual(unref(filterForm).status, "pending")) ? " selected" : ""}${_scopeId}>Pending</option><option value="completed"${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).status) ? ssrLooseContain(unref(filterForm).status, "completed") : ssrLooseEqual(unref(filterForm).status, "completed")) ? " selected" : ""}${_scopeId}>Completed</option><option value="overdue"${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).status) ? ssrLooseContain(unref(filterForm).status, "overdue") : ssrLooseEqual(unref(filterForm).status, "overdue")) ? " selected" : ""}${_scopeId}>Overdue</option></select></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Priority</label><select class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).priority) ? ssrLooseContain(unref(filterForm).priority, "") : ssrLooseEqual(unref(filterForm).priority, "")) ? " selected" : ""}${_scopeId}>All Priorities</option><!--[-->`);
            ssrRenderList(__props.priorities, (label, value) => {
              _push2(`<option${ssrRenderAttr("value", value)}${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).priority) ? ssrLooseContain(unref(filterForm).priority, value) : ssrLooseEqual(unref(filterForm).priority, value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(label)}</option>`);
            });
            _push2(`<!--]--></select></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Category</label><select class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).category_id) ? ssrLooseContain(unref(filterForm).category_id, "") : ssrLooseEqual(unref(filterForm).category_id, "")) ? " selected" : ""}${_scopeId}>All Categories</option><!--[-->`);
            ssrRenderList(__props.categories, (category) => {
              _push2(`<option${ssrRenderAttr("value", category.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).category_id) ? ssrLooseContain(unref(filterForm).category_id, category.id) : ssrLooseEqual(unref(filterForm).category_id, category.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(category.name)}</option>`);
            });
            _push2(`<!--]--></select></div><div${_scopeId}><label class="block text-sm font-medium text-gray-700 mb-1"${_scopeId}>Sort By</label><select class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"${_scopeId}><option value="created_at"${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).sort_by) ? ssrLooseContain(unref(filterForm).sort_by, "created_at") : ssrLooseEqual(unref(filterForm).sort_by, "created_at")) ? " selected" : ""}${_scopeId}>Created Date</option><option value="updated_at"${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).sort_by) ? ssrLooseContain(unref(filterForm).sort_by, "updated_at") : ssrLooseEqual(unref(filterForm).sort_by, "updated_at")) ? " selected" : ""}${_scopeId}>Updated Date</option><option value="due_date"${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).sort_by) ? ssrLooseContain(unref(filterForm).sort_by, "due_date") : ssrLooseEqual(unref(filterForm).sort_by, "due_date")) ? " selected" : ""}${_scopeId}>Due Date</option><option value="priority"${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).sort_by) ? ssrLooseContain(unref(filterForm).sort_by, "priority") : ssrLooseEqual(unref(filterForm).sort_by, "priority")) ? " selected" : ""}${_scopeId}>Priority</option><option value="title"${ssrIncludeBooleanAttr(Array.isArray(unref(filterForm).sort_by) ? ssrLooseContain(unref(filterForm).sort_by, "title") : ssrLooseEqual(unref(filterForm).sort_by, "title")) ? " selected" : ""}${_scopeId}>Title</option></select></div></div><div class="mt-4 flex justify-end"${_scopeId}><button class="text-sm text-gray-600 hover:text-gray-900"${_scopeId}> Clear all filters </button></div></div></div><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg"${_scopeId}>`);
            if (__props.todos.data.length > 0) {
              _push2(`<div${_scopeId}><div class="px-6 py-3 border-b border-gray-200 bg-gray-50"${_scopeId}><div class="flex items-center"${_scopeId}><input type="checkbox"${ssrIncludeBooleanAttr(allSelected.value) ? " checked" : ""}${ssrRenderAttr("indeterminate", someSelected.value)} class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"${_scopeId}><label class="ml-3 text-sm text-gray-600"${_scopeId}>${ssrInterpolate(allSelected.value ? "Deselect all" : "Select all")}</label></div></div><div class="divide-y divide-gray-200"${_scopeId}><!--[-->`);
              ssrRenderList(__props.todos.data, (todo) => {
                _push2(`<div class="px-6 py-4 hover:bg-gray-50"${_scopeId}><div class="flex items-start space-x-4"${_scopeId}><input${ssrIncludeBooleanAttr(Array.isArray(selectedTodos.value) ? ssrLooseContain(selectedTodos.value, todo.id) : selectedTodos.value) ? " checked" : ""}${ssrRenderAttr("value", todo.id)} type="checkbox" class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"${_scopeId}><button class="mt-1 flex-shrink-0"${_scopeId}>`);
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
                _push2(`<div class="flex items-center space-x-4 mt-2"${_scopeId}><span class="${ssrRenderClass(["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(todo.priority)])}"${_scopeId}>${ssrInterpolate(__props.priorities[todo.priority])}</span>`);
                if (todo.category) {
                  _push2(`<span class="inline-flex items-center text-xs text-gray-500"${_scopeId}><span style="${ssrRenderStyle({ backgroundColor: todo.category.color })}" class="w-2 h-2 rounded-full mr-1"${_scopeId}></span> ${ssrInterpolate(todo.category.name)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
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
              _push2(`<!--]--></div>`);
              if (__props.todos.links && __props.todos.links.length > 3) {
                _push2(`<div class="px-6 py-3 border-t border-gray-200 bg-gray-50"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div class="text-sm text-gray-700"${_scopeId}> Showing ${ssrInterpolate(__props.todos.from)} to ${ssrInterpolate(__props.todos.to)} of ${ssrInterpolate(__props.todos.total)} results </div><div class="flex space-x-2"${_scopeId}><!--[-->`);
                ssrRenderList(__props.todos.links, (link) => {
                  _push2(ssrRenderComponent(unref(Link), {
                    key: link.label,
                    href: link.url,
                    class: [
                      "px-3 py-2 text-sm font-medium border rounded-md",
                      link.active ? "bg-primary-50 border-primary-500 text-primary-600" : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50",
                      !link.url ? "opacity-50 cursor-not-allowed" : "hover:text-gray-700"
                    ]
                  }, null, _parent2, _scopeId));
                });
                _push2(`<!--]--></div></div></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<div class="px-6 py-12 text-center"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(ClockIcon), { class: "w-12 h-12 mx-auto text-gray-300 mb-4" }, null, _parent2, _scopeId));
              _push2(`<h3 class="text-lg font-medium text-gray-900 mb-2"${_scopeId}>No todos found</h3><p class="text-gray-500 mb-6"${_scopeId}>Get started by creating your first todo.</p>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("todos.create"),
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
              _push2(`</div>`);
            }
            _push2(`</div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-12" }, [
                createVNode("div", { class: "max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6" }, [
                  createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6" }, [
                    createVNode("div", { class: "flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0" }, [
                      createVNode("div", { class: "flex-1 max-w-lg" }, [
                        createVNode("div", { class: "relative" }, [
                          createVNode(unref(MagnifyingGlassIcon), { class: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" }),
                          withDirectives(createVNode("input", {
                            "onUpdate:modelValue": ($event) => unref(filterForm).search = $event,
                            onKeyup: withKeys(applyFilters, ["enter"]),
                            type: "text",
                            placeholder: "Search todos...",
                            class: "pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                          }, null, 40, ["onUpdate:modelValue"]), [
                            [vModelText, unref(filterForm).search]
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "flex items-center space-x-3" }, [
                        createVNode("button", {
                          onClick: ($event) => showFilters.value = !showFilters.value,
                          class: "inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                        }, [
                          createVNode(unref(FunnelIcon), { class: "w-4 h-4 mr-2" }),
                          createTextVNode(" Filters ")
                        ], 8, ["onClick"]),
                        selectedTodos.value.length > 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "flex items-center space-x-2"
                        }, [
                          createVNode("span", { class: "text-sm text-gray-600" }, toDisplayString(selectedTodos.value.length) + " selected", 1),
                          createVNode("button", {
                            onClick: bulkComplete,
                            class: "inline-flex items-center px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded hover:bg-green-200"
                          }, [
                            createVNode(unref(CheckIcon), { class: "w-3 h-3 mr-1" }),
                            createTextVNode(" Complete ")
                          ]),
                          createVNode("button", {
                            onClick: bulkIncomplete,
                            class: "inline-flex items-center px-2 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded hover:bg-blue-200"
                          }, [
                            createVNode(unref(ClockIcon), { class: "w-3 h-3 mr-1" }),
                            createTextVNode(" Reopen ")
                          ]),
                          createVNode("button", {
                            onClick: bulkDelete,
                            class: "inline-flex items-center px-2 py-1 text-xs font-medium text-red-700 bg-red-100 rounded hover:bg-red-200"
                          }, [
                            createVNode(unref(TrashIcon), { class: "w-3 h-3 mr-1" }),
                            createTextVNode(" Delete ")
                          ])
                        ])) : createCommentVNode("", true)
                      ])
                    ]),
                    withDirectives(createVNode("div", { class: "mt-4 pt-4 border-t border-gray-200" }, [
                      createVNode("div", { class: "grid grid-cols-1 md:grid-cols-4 gap-4" }, [
                        createVNode("div", null, [
                          createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Status"),
                          withDirectives(createVNode("select", {
                            "onUpdate:modelValue": ($event) => unref(filterForm).status = $event,
                            onChange: applyFilters,
                            class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                          }, [
                            createVNode("option", { value: "" }, "All"),
                            createVNode("option", { value: "pending" }, "Pending"),
                            createVNode("option", { value: "completed" }, "Completed"),
                            createVNode("option", { value: "overdue" }, "Overdue")
                          ], 40, ["onUpdate:modelValue"]), [
                            [vModelSelect, unref(filterForm).status]
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Priority"),
                          withDirectives(createVNode("select", {
                            "onUpdate:modelValue": ($event) => unref(filterForm).priority = $event,
                            onChange: applyFilters,
                            class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                          }, [
                            createVNode("option", { value: "" }, "All Priorities"),
                            (openBlock(true), createBlock(Fragment, null, renderList(__props.priorities, (label, value) => {
                              return openBlock(), createBlock("option", {
                                key: value,
                                value
                              }, toDisplayString(label), 9, ["value"]);
                            }), 128))
                          ], 40, ["onUpdate:modelValue"]), [
                            [vModelSelect, unref(filterForm).priority]
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Category"),
                          withDirectives(createVNode("select", {
                            "onUpdate:modelValue": ($event) => unref(filterForm).category_id = $event,
                            onChange: applyFilters,
                            class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                          }, [
                            createVNode("option", { value: "" }, "All Categories"),
                            (openBlock(true), createBlock(Fragment, null, renderList(__props.categories, (category) => {
                              return openBlock(), createBlock("option", {
                                key: category.id,
                                value: category.id
                              }, toDisplayString(category.name), 9, ["value"]);
                            }), 128))
                          ], 40, ["onUpdate:modelValue"]), [
                            [vModelSelect, unref(filterForm).category_id]
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("label", { class: "block text-sm font-medium text-gray-700 mb-1" }, "Sort By"),
                          withDirectives(createVNode("select", {
                            "onUpdate:modelValue": ($event) => unref(filterForm).sort_by = $event,
                            onChange: applyFilters,
                            class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                          }, [
                            createVNode("option", { value: "created_at" }, "Created Date"),
                            createVNode("option", { value: "updated_at" }, "Updated Date"),
                            createVNode("option", { value: "due_date" }, "Due Date"),
                            createVNode("option", { value: "priority" }, "Priority"),
                            createVNode("option", { value: "title" }, "Title")
                          ], 40, ["onUpdate:modelValue"]), [
                            [vModelSelect, unref(filterForm).sort_by]
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "mt-4 flex justify-end" }, [
                        createVNode("button", {
                          onClick: clearFilters,
                          class: "text-sm text-gray-600 hover:text-gray-900"
                        }, " Clear all filters ")
                      ])
                    ], 512), [
                      [vShow, showFilters.value]
                    ])
                  ]),
                  createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg" }, [
                    __props.todos.data.length > 0 ? (openBlock(), createBlock("div", { key: 0 }, [
                      createVNode("div", { class: "px-6 py-3 border-b border-gray-200 bg-gray-50" }, [
                        createVNode("div", { class: "flex items-center" }, [
                          createVNode("input", {
                            type: "checkbox",
                            checked: allSelected.value,
                            indeterminate: someSelected.value,
                            onChange: toggleSelectAll,
                            class: "h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                          }, null, 40, ["checked", "indeterminate"]),
                          createVNode("label", { class: "ml-3 text-sm text-gray-600" }, toDisplayString(allSelected.value ? "Deselect all" : "Select all"), 1)
                        ])
                      ]),
                      createVNode("div", { class: "divide-y divide-gray-200" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.todos.data, (todo) => {
                          return openBlock(), createBlock("div", {
                            key: todo.id,
                            class: "px-6 py-4 hover:bg-gray-50"
                          }, [
                            createVNode("div", { class: "flex items-start space-x-4" }, [
                              withDirectives(createVNode("input", {
                                "onUpdate:modelValue": ($event) => selectedTodos.value = $event,
                                value: todo.id,
                                type: "checkbox",
                                class: "h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
                              }, null, 8, ["onUpdate:modelValue", "value"]), [
                                [vModelCheckbox, selectedTodos.value]
                              ]),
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
                                      }, toDisplayString(__props.priorities[todo.priority]), 3),
                                      todo.category ? (openBlock(), createBlock("span", {
                                        key: 0,
                                        class: "inline-flex items-center text-xs text-gray-500"
                                      }, [
                                        createVNode("span", {
                                          style: { backgroundColor: todo.category.color },
                                          class: "w-2 h-2 rounded-full mr-1"
                                        }, null, 4),
                                        createTextVNode(" " + toDisplayString(todo.category.name), 1)
                                      ])) : createCommentVNode("", true),
                                      todo.due_date ? (openBlock(), createBlock("span", {
                                        key: 1,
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
                                        key: 2,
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
                      ]),
                      __props.todos.links && __props.todos.links.length > 3 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "px-6 py-3 border-t border-gray-200 bg-gray-50"
                      }, [
                        createVNode("div", { class: "flex items-center justify-between" }, [
                          createVNode("div", { class: "text-sm text-gray-700" }, " Showing " + toDisplayString(__props.todos.from) + " to " + toDisplayString(__props.todos.to) + " of " + toDisplayString(__props.todos.total) + " results ", 1),
                          createVNode("div", { class: "flex space-x-2" }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(__props.todos.links, (link) => {
                              return openBlock(), createBlock(unref(Link), {
                                key: link.label,
                                href: link.url,
                                innerHTML: link.label,
                                class: [
                                  "px-3 py-2 text-sm font-medium border rounded-md",
                                  link.active ? "bg-primary-50 border-primary-500 text-primary-600" : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50",
                                  !link.url ? "opacity-50 cursor-not-allowed" : "hover:text-gray-700"
                                ]
                              }, null, 8, ["href", "innerHTML", "class"]);
                            }), 128))
                          ])
                        ])
                      ])) : createCommentVNode("", true)
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "px-6 py-12 text-center"
                    }, [
                      createVNode(unref(ClockIcon), { class: "w-12 h-12 mx-auto text-gray-300 mb-4" }),
                      createVNode("h3", { class: "text-lg font-medium text-gray-900 mb-2" }, "No todos found"),
                      createVNode("p", { class: "text-gray-500 mb-6" }, "Get started by creating your first todo."),
                      createVNode(unref(Link), {
                        href: _ctx.route("todos.create"),
                        class: "inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300"
                      }, {
                        default: withCtx(() => [
                          createVNode(unref(PlusIcon), { class: "w-4 h-4 mr-2" }),
                          createTextVNode(" Create Todo ")
                        ]),
                        _: 1
                      }, 8, ["href"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Todos/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};

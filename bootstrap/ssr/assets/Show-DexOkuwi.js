import { unref, withCtx, createVNode, createTextVNode, createBlock, createCommentVNode, toDisplayString, openBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderList, ssrRenderStyle } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-8TbwyeTu.js";
import { Head, Link, router } from "@inertiajs/vue3";
import { CheckCircleIcon, ExclamationTriangleIcon, CalendarIcon, ClockIcon, TagIcon, PencilIcon, TrashIcon, FolderIcon } from "@heroicons/vue/24/outline";
import "./ApplicationLogo-B2173abF.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Show",
  __ssrInlineRender: true,
  props: {
    todo: Object
  },
  setup(__props) {
    const props = __props;
    const toggleTodo = () => {
      router.post(route("todos.toggle", props.todo.id), {}, {
        preserveScroll: true
      });
    };
    const deleteTodo = () => {
      if (confirm("Are you sure you want to delete this todo?")) {
        router.delete(route("todos.destroy", props.todo.id));
      }
    };
    const getPriorityColor = (priority) => {
      const colors = {
        high: "text-red-600 bg-red-100 border-red-200",
        medium: "text-yellow-600 bg-yellow-100 border-yellow-200",
        low: "text-green-600 bg-green-100 border-green-200"
      };
      return colors[priority] || "text-gray-600 bg-gray-100 border-gray-200";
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
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
      });
    };
    const formatRelativeDate = (dateString) => {
      if (!dateString) return "";
      const date = new Date(dateString);
      const now = /* @__PURE__ */ new Date();
      const diffTime = date - now;
      const diffDays = Math.ceil(diffTime / (1e3 * 60 * 60 * 24));
      if (diffDays === 0) return "Today";
      if (diffDays === 1) return "Tomorrow";
      if (diffDays === -1) return "Yesterday";
      if (diffDays > 1) return `In ${diffDays} days`;
      if (diffDays < -1) return `${Math.abs(diffDays)} days ago`;
      return formatDate(dateString);
    };
    const timeSinceCreation = (dateString) => {
      if (!dateString) return "";
      const date = new Date(dateString);
      const now = /* @__PURE__ */ new Date();
      const diffTime = now - date;
      const diffDays = Math.floor(diffTime / (1e3 * 60 * 60 * 24));
      const diffHours = Math.floor(diffTime / (1e3 * 60 * 60));
      const diffMinutes = Math.floor(diffTime / (1e3 * 60));
      if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
      if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
      if (diffMinutes > 0) return `${diffMinutes} minute${diffMinutes > 1 ? "s" : ""} ago`;
      return "Just now";
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), {
        title: __props.todo.title
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><h2 class="text-xl font-semibold leading-tight text-gray-800"${_scopeId}> Todo Details </h2><p class="text-sm text-gray-600 mt-1"${_scopeId}> Created ${ssrInterpolate(timeSinceCreation(__props.todo.created_at))}</p></div><div class="flex items-center space-x-3"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("todos.edit", __props.todo.id),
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
            _push2(` Delete </button>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("todos.index"),
              class: "text-gray-600 hover:text-gray-900"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` ← Back to Todos `);
                } else {
                  return [
                    createTextVNode(" ← Back to Todos ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between" }, [
                createVNode("div", null, [
                  createVNode("h2", { class: "text-xl font-semibold leading-tight text-gray-800" }, " Todo Details "),
                  createVNode("p", { class: "text-sm text-gray-600 mt-1" }, " Created " + toDisplayString(timeSinceCreation(__props.todo.created_at)), 1)
                ]),
                createVNode("div", { class: "flex items-center space-x-3" }, [
                  createVNode(unref(Link), {
                    href: _ctx.route("todos.edit", __props.todo.id),
                    class: "inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  }, {
                    default: withCtx(() => [
                      createVNode(unref(PencilIcon), { class: "w-4 h-4 mr-2" }),
                      createTextVNode(" Edit ")
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode("button", {
                    onClick: deleteTodo,
                    class: "inline-flex items-center px-3 py-2 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  }, [
                    createVNode(unref(TrashIcon), { class: "w-4 h-4 mr-2" }),
                    createTextVNode(" Delete ")
                  ]),
                  createVNode(unref(Link), {
                    href: _ctx.route("todos.index"),
                    class: "text-gray-600 hover:text-gray-900"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" ← Back to Todos ")
                    ]),
                    _: 1
                  }, 8, ["href"])
                ])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="py-12"${_scopeId}><div class="max-w-4xl mx-auto sm:px-6 lg:px-8"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg"${_scopeId}><div class="${ssrRenderClass(["px-6 py-4 border-b border-gray-200", __props.todo.is_completed ? "bg-green-50" : isOverdue(__props.todo) ? "bg-red-50" : isDueToday(__props.todo) ? "bg-yellow-50" : "bg-blue-50"])}"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div class="flex items-center space-x-3"${_scopeId}>`);
            if (__props.todo.is_completed) {
              _push2(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-8 h-8 text-green-600" }, null, _parent2, _scopeId));
            } else if (isOverdue(__props.todo)) {
              _push2(ssrRenderComponent(unref(ExclamationTriangleIcon), { class: "w-8 h-8 text-red-600" }, null, _parent2, _scopeId));
            } else if (isDueToday(__props.todo)) {
              _push2(ssrRenderComponent(unref(CalendarIcon), { class: "w-8 h-8 text-yellow-600" }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(unref(ClockIcon), { class: "w-8 h-8 text-blue-600" }, null, _parent2, _scopeId));
            }
            _push2(`<div${_scopeId}><p class="${ssrRenderClass(["text-lg font-semibold", __props.todo.is_completed ? "text-green-800" : isOverdue(__props.todo) ? "text-red-800" : isDueToday(__props.todo) ? "text-yellow-800" : "text-blue-800"])}"${_scopeId}>${ssrInterpolate(__props.todo.is_completed ? "Completed" : isOverdue(__props.todo) ? "Overdue" : isDueToday(__props.todo) ? "Due Today" : "Pending")}</p><p class="${ssrRenderClass(["text-sm", __props.todo.is_completed ? "text-green-600" : isOverdue(__props.todo) ? "text-red-600" : isDueToday(__props.todo) ? "text-yellow-600" : "text-blue-600"])}"${_scopeId}>`);
            if (__props.todo.is_completed) {
              _push2(`<span${_scopeId}> Completed on ${ssrInterpolate(formatDate(__props.todo.completed_at))}</span>`);
            } else if (__props.todo.due_date) {
              _push2(`<span${_scopeId}> Due ${ssrInterpolate(formatRelativeDate(__props.todo.due_date))}</span>`);
            } else {
              _push2(`<span${_scopeId}> No due date set </span>`);
            }
            _push2(`</p></div></div><button class="${ssrRenderClass([
              "inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md",
              __props.todo.is_completed ? "text-blue-700 bg-blue-100 hover:bg-blue-200" : "text-green-700 bg-green-100 hover:bg-green-200"
            ])}"${_scopeId}>`);
            if (!__props.todo.is_completed) {
              _push2(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-4 h-4 mr-2" }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(unref(ClockIcon), { class: "w-4 h-4 mr-2" }, null, _parent2, _scopeId));
            }
            _push2(` ${ssrInterpolate(__props.todo.is_completed ? "Mark as Pending" : "Mark as Complete")}</button></div></div><div class="p-6"${_scopeId}><div class="grid grid-cols-1 lg:grid-cols-3 gap-6"${_scopeId}><div class="lg:col-span-2 space-y-6"${_scopeId}><div${_scopeId}><h1 class="${ssrRenderClass(["text-2xl font-bold mb-3", __props.todo.is_completed ? "line-through text-gray-500" : "text-gray-900"])}"${_scopeId}>${ssrInterpolate(__props.todo.title)}</h1>`);
            if (__props.todo.description) {
              _push2(`<div class="${ssrRenderClass(["prose max-w-none", __props.todo.is_completed ? "line-through text-gray-400" : "text-gray-700"])}"${_scopeId}><p class="whitespace-pre-wrap"${_scopeId}>${ssrInterpolate(__props.todo.description)}</p></div>`);
            } else {
              _push2(`<p class="text-gray-500 italic"${_scopeId}> No description provided. </p>`);
            }
            _push2(`</div>`);
            if (__props.todo.tags && __props.todo.tags.length > 0) {
              _push2(`<div${_scopeId}><h3 class="text-sm font-medium text-gray-900 mb-2 flex items-center"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(TagIcon), { class: "w-4 h-4 mr-2" }, null, _parent2, _scopeId));
              _push2(` Tags </h3><div class="flex flex-wrap gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(__props.todo.tags, (tag) => {
                _push2(`<span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"${_scopeId}>${ssrInterpolate(tag)}</span>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div${_scopeId}><h3 class="text-sm font-medium text-gray-900 mb-3"${_scopeId}>Activity</h3><div class="flow-root"${_scopeId}><ul class="-mb-8"${_scopeId}>`);
            if (__props.todo.completed_at) {
              _push2(`<li${_scopeId}><div class="relative pb-8"${_scopeId}><div class="relative flex space-x-3"${_scopeId}><div${_scopeId}><span class="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center ring-8 ring-white"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(CheckCircleIcon), { class: "h-5 w-5 text-white" }, null, _parent2, _scopeId));
              _push2(`</span></div><div class="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5"${_scopeId}><div${_scopeId}><p class="text-sm text-gray-500"${_scopeId}> Todo marked as completed </p></div><div class="whitespace-nowrap text-right text-sm text-gray-500"${_scopeId}>${ssrInterpolate(formatDate(__props.todo.completed_at))}</div></div></div></div></li>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.todo.updated_at !== __props.todo.created_at) {
              _push2(`<li${_scopeId}><div class="relative pb-8"${_scopeId}><div class="relative flex space-x-3"${_scopeId}><div${_scopeId}><span class="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center ring-8 ring-white"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(PencilIcon), { class: "h-5 w-5 text-white" }, null, _parent2, _scopeId));
              _push2(`</span></div><div class="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5"${_scopeId}><div${_scopeId}><p class="text-sm text-gray-500"${_scopeId}> Todo updated </p></div><div class="whitespace-nowrap text-right text-sm text-gray-500"${_scopeId}>${ssrInterpolate(formatDate(__props.todo.updated_at))}</div></div></div></div></li>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<li${_scopeId}><div class="relative"${_scopeId}><div class="relative flex space-x-3"${_scopeId}><div${_scopeId}><span class="h-8 w-8 rounded-full bg-gray-400 flex items-center justify-center ring-8 ring-white"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(ClockIcon), { class: "h-5 w-5 text-white" }, null, _parent2, _scopeId));
            _push2(`</span></div><div class="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5"${_scopeId}><div${_scopeId}><p class="text-sm text-gray-500"${_scopeId}> Todo created </p></div><div class="whitespace-nowrap text-right text-sm text-gray-500"${_scopeId}>${ssrInterpolate(formatDate(__props.todo.created_at))}</div></div></div></div></li></ul></div></div></div><div class="space-y-6"${_scopeId}><div class="bg-gray-50 rounded-lg p-4"${_scopeId}><h3 class="text-sm font-medium text-gray-900 mb-3"${_scopeId}>Details</h3><dl class="space-y-3"${_scopeId}><div${_scopeId}><dt class="text-xs font-medium text-gray-500 uppercase tracking-wide"${_scopeId}>Priority</dt><dd class="mt-1"${_scopeId}><span class="${ssrRenderClass(["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(__props.todo.priority)])}"${_scopeId}>${ssrInterpolate(__props.todo.priority.charAt(0).toUpperCase() + __props.todo.priority.slice(1))}</span></dd></div><div${_scopeId}><dt class="text-xs font-medium text-gray-500 uppercase tracking-wide"${_scopeId}>Category</dt><dd class="mt-1"${_scopeId}>`);
            if (__props.todo.category) {
              _push2(`<div class="flex items-center space-x-2"${_scopeId}><span style="${ssrRenderStyle({ backgroundColor: __props.todo.category.color })}" class="w-3 h-3 rounded-full"${_scopeId}></span><span class="text-sm text-gray-900"${_scopeId}>${ssrInterpolate(__props.todo.category.name)}</span></div>`);
            } else {
              _push2(`<span class="text-sm text-gray-500"${_scopeId}>No category</span>`);
            }
            _push2(`</dd></div><div${_scopeId}><dt class="text-xs font-medium text-gray-500 uppercase tracking-wide"${_scopeId}>Due Date</dt><dd class="mt-1"${_scopeId}>`);
            if (__props.todo.due_date) {
              _push2(`<div class="flex items-center space-x-2"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(CalendarIcon), { class: "w-4 h-4 text-gray-400" }, null, _parent2, _scopeId));
              _push2(`<div${_scopeId}><div class="text-sm text-gray-900"${_scopeId}>${ssrInterpolate(formatDate(__props.todo.due_date))}</div><div class="${ssrRenderClass(["text-xs", isOverdue(__props.todo) ? "text-red-600" : isDueToday(__props.todo) ? "text-yellow-600" : "text-gray-500"])}"${_scopeId}>${ssrInterpolate(formatRelativeDate(__props.todo.due_date))}</div></div></div>`);
            } else {
              _push2(`<span class="text-sm text-gray-500"${_scopeId}>No due date</span>`);
            }
            _push2(`</dd></div><div${_scopeId}><dt class="text-xs font-medium text-gray-500 uppercase tracking-wide"${_scopeId}>Status</dt><dd class="mt-1"${_scopeId}><span class="${ssrRenderClass([
              "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
              __props.todo.is_completed ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
            ])}"${_scopeId}>${ssrInterpolate(__props.todo.is_completed ? "Completed" : "Pending")}</span></dd></div></dl></div><div class="bg-gray-50 rounded-lg p-4"${_scopeId}><h3 class="text-sm font-medium text-gray-900 mb-3"${_scopeId}>Actions</h3><div class="space-y-2"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("todos.edit", __props.todo.id),
              class: "block w-full text-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(unref(PencilIcon), { class: "w-4 h-4 inline mr-2" }, null, _parent3, _scopeId2));
                  _push3(` Edit Todo `);
                } else {
                  return [
                    createVNode(unref(PencilIcon), { class: "w-4 h-4 inline mr-2" }),
                    createTextVNode(" Edit Todo ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<button class="${ssrRenderClass([
              "block w-full text-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2",
              __props.todo.is_completed ? "text-blue-700 bg-blue-100 hover:bg-blue-200 focus:ring-blue-500" : "text-green-700 bg-green-100 hover:bg-green-200 focus:ring-green-500"
            ])}"${_scopeId}>`);
            if (!__props.todo.is_completed) {
              _push2(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-4 h-4 inline mr-2" }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(unref(ClockIcon), { class: "w-4 h-4 inline mr-2" }, null, _parent2, _scopeId));
            }
            _push2(` ${ssrInterpolate(__props.todo.is_completed ? "Mark as Pending" : "Mark as Complete")}</button><button class="block w-full text-center px-3 py-2 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(TrashIcon), { class: "w-4 h-4 inline mr-2" }, null, _parent2, _scopeId));
            _push2(` Delete Todo </button></div></div>`);
            if (__props.todo.category) {
              _push2(`<div class="bg-gray-50 rounded-lg p-4"${_scopeId}><h3 class="text-sm font-medium text-gray-900 mb-2"${_scopeId}>Category</h3>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("categories.show", __props.todo.category.id),
                class: "flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200 hover:bg-gray-50"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<span style="${ssrRenderStyle({ backgroundColor: __props.todo.category.color })}" class="w-4 h-4 rounded-full"${_scopeId2}></span><div class="flex-1"${_scopeId2}><p class="text-sm font-medium text-gray-900"${_scopeId2}>${ssrInterpolate(__props.todo.category.name)}</p>`);
                    if (__props.todo.category.description) {
                      _push3(`<p class="text-xs text-gray-500"${_scopeId2}>${ssrInterpolate(__props.todo.category.description)}</p>`);
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`</div>`);
                    _push3(ssrRenderComponent(unref(FolderIcon), { class: "w-4 h-4 text-gray-400" }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode("span", {
                        style: { backgroundColor: __props.todo.category.color },
                        class: "w-4 h-4 rounded-full"
                      }, null, 4),
                      createVNode("div", { class: "flex-1" }, [
                        createVNode("p", { class: "text-sm font-medium text-gray-900" }, toDisplayString(__props.todo.category.name), 1),
                        __props.todo.category.description ? (openBlock(), createBlock("p", {
                          key: 0,
                          class: "text-xs text-gray-500"
                        }, toDisplayString(__props.todo.category.description), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode(unref(FolderIcon), { class: "w-4 h-4 text-gray-400" })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-12" }, [
                createVNode("div", { class: "max-w-4xl mx-auto sm:px-6 lg:px-8" }, [
                  createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg" }, [
                    createVNode("div", {
                      class: ["px-6 py-4 border-b border-gray-200", __props.todo.is_completed ? "bg-green-50" : isOverdue(__props.todo) ? "bg-red-50" : isDueToday(__props.todo) ? "bg-yellow-50" : "bg-blue-50"]
                    }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", { class: "flex items-center space-x-3" }, [
                          __props.todo.is_completed ? (openBlock(), createBlock(unref(CheckCircleIcon), {
                            key: 0,
                            class: "w-8 h-8 text-green-600"
                          })) : isOverdue(__props.todo) ? (openBlock(), createBlock(unref(ExclamationTriangleIcon), {
                            key: 1,
                            class: "w-8 h-8 text-red-600"
                          })) : isDueToday(__props.todo) ? (openBlock(), createBlock(unref(CalendarIcon), {
                            key: 2,
                            class: "w-8 h-8 text-yellow-600"
                          })) : (openBlock(), createBlock(unref(ClockIcon), {
                            key: 3,
                            class: "w-8 h-8 text-blue-600"
                          })),
                          createVNode("div", null, [
                            createVNode("p", {
                              class: ["text-lg font-semibold", __props.todo.is_completed ? "text-green-800" : isOverdue(__props.todo) ? "text-red-800" : isDueToday(__props.todo) ? "text-yellow-800" : "text-blue-800"]
                            }, toDisplayString(__props.todo.is_completed ? "Completed" : isOverdue(__props.todo) ? "Overdue" : isDueToday(__props.todo) ? "Due Today" : "Pending"), 3),
                            createVNode("p", {
                              class: ["text-sm", __props.todo.is_completed ? "text-green-600" : isOverdue(__props.todo) ? "text-red-600" : isDueToday(__props.todo) ? "text-yellow-600" : "text-blue-600"]
                            }, [
                              __props.todo.is_completed ? (openBlock(), createBlock("span", { key: 0 }, " Completed on " + toDisplayString(formatDate(__props.todo.completed_at)), 1)) : __props.todo.due_date ? (openBlock(), createBlock("span", { key: 1 }, " Due " + toDisplayString(formatRelativeDate(__props.todo.due_date)), 1)) : (openBlock(), createBlock("span", { key: 2 }, " No due date set "))
                            ], 2)
                          ])
                        ]),
                        createVNode("button", {
                          onClick: toggleTodo,
                          class: [
                            "inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md",
                            __props.todo.is_completed ? "text-blue-700 bg-blue-100 hover:bg-blue-200" : "text-green-700 bg-green-100 hover:bg-green-200"
                          ]
                        }, [
                          !__props.todo.is_completed ? (openBlock(), createBlock(unref(CheckCircleIcon), {
                            key: 0,
                            class: "w-4 h-4 mr-2"
                          })) : (openBlock(), createBlock(unref(ClockIcon), {
                            key: 1,
                            class: "w-4 h-4 mr-2"
                          })),
                          createTextVNode(" " + toDisplayString(__props.todo.is_completed ? "Mark as Pending" : "Mark as Complete"), 1)
                        ], 2)
                      ])
                    ], 2),
                    createVNode("div", { class: "p-6" }, [
                      createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-3 gap-6" }, [
                        createVNode("div", { class: "lg:col-span-2 space-y-6" }, [
                          createVNode("div", null, [
                            createVNode("h1", {
                              class: ["text-2xl font-bold mb-3", __props.todo.is_completed ? "line-through text-gray-500" : "text-gray-900"]
                            }, toDisplayString(__props.todo.title), 3),
                            __props.todo.description ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: ["prose max-w-none", __props.todo.is_completed ? "line-through text-gray-400" : "text-gray-700"]
                            }, [
                              createVNode("p", { class: "whitespace-pre-wrap" }, toDisplayString(__props.todo.description), 1)
                            ], 2)) : (openBlock(), createBlock("p", {
                              key: 1,
                              class: "text-gray-500 italic"
                            }, " No description provided. "))
                          ]),
                          __props.todo.tags && __props.todo.tags.length > 0 ? (openBlock(), createBlock("div", { key: 0 }, [
                            createVNode("h3", { class: "text-sm font-medium text-gray-900 mb-2 flex items-center" }, [
                              createVNode(unref(TagIcon), { class: "w-4 h-4 mr-2" }),
                              createTextVNode(" Tags ")
                            ]),
                            createVNode("div", { class: "flex flex-wrap gap-2" }, [
                              (openBlock(true), createBlock(Fragment, null, renderList(__props.todo.tags, (tag) => {
                                return openBlock(), createBlock("span", {
                                  key: tag,
                                  class: "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                                }, toDisplayString(tag), 1);
                              }), 128))
                            ])
                          ])) : createCommentVNode("", true),
                          createVNode("div", null, [
                            createVNode("h3", { class: "text-sm font-medium text-gray-900 mb-3" }, "Activity"),
                            createVNode("div", { class: "flow-root" }, [
                              createVNode("ul", { class: "-mb-8" }, [
                                __props.todo.completed_at ? (openBlock(), createBlock("li", { key: 0 }, [
                                  createVNode("div", { class: "relative pb-8" }, [
                                    createVNode("div", { class: "relative flex space-x-3" }, [
                                      createVNode("div", null, [
                                        createVNode("span", { class: "h-8 w-8 rounded-full bg-green-500 flex items-center justify-center ring-8 ring-white" }, [
                                          createVNode(unref(CheckCircleIcon), { class: "h-5 w-5 text-white" })
                                        ])
                                      ]),
                                      createVNode("div", { class: "flex min-w-0 flex-1 justify-between space-x-4 pt-1.5" }, [
                                        createVNode("div", null, [
                                          createVNode("p", { class: "text-sm text-gray-500" }, " Todo marked as completed ")
                                        ]),
                                        createVNode("div", { class: "whitespace-nowrap text-right text-sm text-gray-500" }, toDisplayString(formatDate(__props.todo.completed_at)), 1)
                                      ])
                                    ])
                                  ])
                                ])) : createCommentVNode("", true),
                                __props.todo.updated_at !== __props.todo.created_at ? (openBlock(), createBlock("li", { key: 1 }, [
                                  createVNode("div", { class: "relative pb-8" }, [
                                    createVNode("div", { class: "relative flex space-x-3" }, [
                                      createVNode("div", null, [
                                        createVNode("span", { class: "h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center ring-8 ring-white" }, [
                                          createVNode(unref(PencilIcon), { class: "h-5 w-5 text-white" })
                                        ])
                                      ]),
                                      createVNode("div", { class: "flex min-w-0 flex-1 justify-between space-x-4 pt-1.5" }, [
                                        createVNode("div", null, [
                                          createVNode("p", { class: "text-sm text-gray-500" }, " Todo updated ")
                                        ]),
                                        createVNode("div", { class: "whitespace-nowrap text-right text-sm text-gray-500" }, toDisplayString(formatDate(__props.todo.updated_at)), 1)
                                      ])
                                    ])
                                  ])
                                ])) : createCommentVNode("", true),
                                createVNode("li", null, [
                                  createVNode("div", { class: "relative" }, [
                                    createVNode("div", { class: "relative flex space-x-3" }, [
                                      createVNode("div", null, [
                                        createVNode("span", { class: "h-8 w-8 rounded-full bg-gray-400 flex items-center justify-center ring-8 ring-white" }, [
                                          createVNode(unref(ClockIcon), { class: "h-5 w-5 text-white" })
                                        ])
                                      ]),
                                      createVNode("div", { class: "flex min-w-0 flex-1 justify-between space-x-4 pt-1.5" }, [
                                        createVNode("div", null, [
                                          createVNode("p", { class: "text-sm text-gray-500" }, " Todo created ")
                                        ]),
                                        createVNode("div", { class: "whitespace-nowrap text-right text-sm text-gray-500" }, toDisplayString(formatDate(__props.todo.created_at)), 1)
                                      ])
                                    ])
                                  ])
                                ])
                              ])
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "space-y-6" }, [
                          createVNode("div", { class: "bg-gray-50 rounded-lg p-4" }, [
                            createVNode("h3", { class: "text-sm font-medium text-gray-900 mb-3" }, "Details"),
                            createVNode("dl", { class: "space-y-3" }, [
                              createVNode("div", null, [
                                createVNode("dt", { class: "text-xs font-medium text-gray-500 uppercase tracking-wide" }, "Priority"),
                                createVNode("dd", { class: "mt-1" }, [
                                  createVNode("span", {
                                    class: ["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(__props.todo.priority)]
                                  }, toDisplayString(__props.todo.priority.charAt(0).toUpperCase() + __props.todo.priority.slice(1)), 3)
                                ])
                              ]),
                              createVNode("div", null, [
                                createVNode("dt", { class: "text-xs font-medium text-gray-500 uppercase tracking-wide" }, "Category"),
                                createVNode("dd", { class: "mt-1" }, [
                                  __props.todo.category ? (openBlock(), createBlock("div", {
                                    key: 0,
                                    class: "flex items-center space-x-2"
                                  }, [
                                    createVNode("span", {
                                      style: { backgroundColor: __props.todo.category.color },
                                      class: "w-3 h-3 rounded-full"
                                    }, null, 4),
                                    createVNode("span", { class: "text-sm text-gray-900" }, toDisplayString(__props.todo.category.name), 1)
                                  ])) : (openBlock(), createBlock("span", {
                                    key: 1,
                                    class: "text-sm text-gray-500"
                                  }, "No category"))
                                ])
                              ]),
                              createVNode("div", null, [
                                createVNode("dt", { class: "text-xs font-medium text-gray-500 uppercase tracking-wide" }, "Due Date"),
                                createVNode("dd", { class: "mt-1" }, [
                                  __props.todo.due_date ? (openBlock(), createBlock("div", {
                                    key: 0,
                                    class: "flex items-center space-x-2"
                                  }, [
                                    createVNode(unref(CalendarIcon), { class: "w-4 h-4 text-gray-400" }),
                                    createVNode("div", null, [
                                      createVNode("div", { class: "text-sm text-gray-900" }, toDisplayString(formatDate(__props.todo.due_date)), 1),
                                      createVNode("div", {
                                        class: ["text-xs", isOverdue(__props.todo) ? "text-red-600" : isDueToday(__props.todo) ? "text-yellow-600" : "text-gray-500"]
                                      }, toDisplayString(formatRelativeDate(__props.todo.due_date)), 3)
                                    ])
                                  ])) : (openBlock(), createBlock("span", {
                                    key: 1,
                                    class: "text-sm text-gray-500"
                                  }, "No due date"))
                                ])
                              ]),
                              createVNode("div", null, [
                                createVNode("dt", { class: "text-xs font-medium text-gray-500 uppercase tracking-wide" }, "Status"),
                                createVNode("dd", { class: "mt-1" }, [
                                  createVNode("span", {
                                    class: [
                                      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                                      __props.todo.is_completed ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                                    ]
                                  }, toDisplayString(__props.todo.is_completed ? "Completed" : "Pending"), 3)
                                ])
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "bg-gray-50 rounded-lg p-4" }, [
                            createVNode("h3", { class: "text-sm font-medium text-gray-900 mb-3" }, "Actions"),
                            createVNode("div", { class: "space-y-2" }, [
                              createVNode(unref(Link), {
                                href: _ctx.route("todos.edit", __props.todo.id),
                                class: "block w-full text-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                              }, {
                                default: withCtx(() => [
                                  createVNode(unref(PencilIcon), { class: "w-4 h-4 inline mr-2" }),
                                  createTextVNode(" Edit Todo ")
                                ]),
                                _: 1
                              }, 8, ["href"]),
                              createVNode("button", {
                                onClick: toggleTodo,
                                class: [
                                  "block w-full text-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2",
                                  __props.todo.is_completed ? "text-blue-700 bg-blue-100 hover:bg-blue-200 focus:ring-blue-500" : "text-green-700 bg-green-100 hover:bg-green-200 focus:ring-green-500"
                                ]
                              }, [
                                !__props.todo.is_completed ? (openBlock(), createBlock(unref(CheckCircleIcon), {
                                  key: 0,
                                  class: "w-4 h-4 inline mr-2"
                                })) : (openBlock(), createBlock(unref(ClockIcon), {
                                  key: 1,
                                  class: "w-4 h-4 inline mr-2"
                                })),
                                createTextVNode(" " + toDisplayString(__props.todo.is_completed ? "Mark as Pending" : "Mark as Complete"), 1)
                              ], 2),
                              createVNode("button", {
                                onClick: deleteTodo,
                                class: "block w-full text-center px-3 py-2 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                              }, [
                                createVNode(unref(TrashIcon), { class: "w-4 h-4 inline mr-2" }),
                                createTextVNode(" Delete Todo ")
                              ])
                            ])
                          ]),
                          __props.todo.category ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "bg-gray-50 rounded-lg p-4"
                          }, [
                            createVNode("h3", { class: "text-sm font-medium text-gray-900 mb-2" }, "Category"),
                            createVNode(unref(Link), {
                              href: _ctx.route("categories.show", __props.todo.category.id),
                              class: "flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200 hover:bg-gray-50"
                            }, {
                              default: withCtx(() => [
                                createVNode("span", {
                                  style: { backgroundColor: __props.todo.category.color },
                                  class: "w-4 h-4 rounded-full"
                                }, null, 4),
                                createVNode("div", { class: "flex-1" }, [
                                  createVNode("p", { class: "text-sm font-medium text-gray-900" }, toDisplayString(__props.todo.category.name), 1),
                                  __props.todo.category.description ? (openBlock(), createBlock("p", {
                                    key: 0,
                                    class: "text-xs text-gray-500"
                                  }, toDisplayString(__props.todo.category.description), 1)) : createCommentVNode("", true)
                                ]),
                                createVNode(unref(FolderIcon), { class: "w-4 h-4 text-gray-400" })
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ])) : createCommentVNode("", true)
                        ])
                      ])
                    ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Todos/Show.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};

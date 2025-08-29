import { unref, withCtx, createVNode, resolveDynamicComponent, createTextVNode, createBlock, createCommentVNode, toDisplayString, openBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderVNode, ssrRenderStyle } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-8TbwyeTu.js";
import { Head, Link } from "@inertiajs/vue3";
import { ArchiveBoxIcon, CheckCircleIcon, ClockIcon, ExclamationTriangleIcon, CalendarIcon, FolderIcon, PlusIcon, ChartBarIcon, FireIcon } from "@heroicons/vue/24/outline";
import "./ApplicationLogo-B2173abF.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Dashboard",
  __ssrInlineRender: true,
  props: {
    stats: Object,
    recentTodos: Array,
    upcomingTodos: Array,
    overdueTodos: Array,
    priorityDistribution: Object,
    categoryStats: Array,
    activityData: Array,
    insights: Array
  },
  setup(__props) {
    const getInsightIcon = (iconName) => {
      const icons = {
        CheckCircleIcon,
        ClockIcon,
        ExclamationTriangleIcon,
        CalendarIcon,
        FireIcon,
        FolderIcon,
        ChartBarIcon,
        ArchiveBoxIcon
      };
      return icons[iconName] || ExclamationTriangleIcon;
    };
    const getInsightColor = (type) => {
      const colors = {
        success: "text-green-600 bg-green-100",
        warning: "text-yellow-600 bg-yellow-100",
        danger: "text-red-600 bg-red-100",
        info: "text-blue-600 bg-blue-100"
      };
      return colors[type] || "text-gray-600 bg-gray-100";
    };
    const getPriorityColor = (priority) => {
      const colors = {
        high: "text-red-600 bg-red-100",
        medium: "text-yellow-600 bg-yellow-100",
        low: "text-green-600 bg-green-100"
      };
      return colors[priority] || "text-gray-600 bg-gray-100";
    };
    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Dashboard" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-between items-center"${_scopeId}><h2 class="text-xl font-semibold leading-tight text-gray-800"${_scopeId}> Dashboard </h2>`);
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
                createVNode("h2", { class: "text-xl font-semibold leading-tight text-gray-800" }, " Dashboard "),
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
            _push2(`<div class="py-12"${_scopeId}><div class="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6"${_scopeId}><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-sm font-medium text-gray-500"${_scopeId}>Total Todos</p><p class="text-3xl font-bold text-gray-900"${_scopeId}>${ssrInterpolate(__props.stats.total_todos)}</p></div>`);
            _push2(ssrRenderComponent(unref(ArchiveBoxIcon), { class: "w-12 h-12 text-primary-600" }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-sm font-medium text-gray-500"${_scopeId}>Completed</p><p class="text-3xl font-bold text-green-600"${_scopeId}>${ssrInterpolate(__props.stats.completed_todos)}</p><p class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(__props.stats.completion_rate)}% rate</p></div>`);
            _push2(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-12 h-12 text-green-600" }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-sm font-medium text-gray-500"${_scopeId}>Pending</p><p class="text-3xl font-bold text-blue-600"${_scopeId}>${ssrInterpolate(__props.stats.pending_todos)}</p></div>`);
            _push2(ssrRenderComponent(unref(ClockIcon), { class: "w-12 h-12 text-blue-600" }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-sm font-medium text-gray-500"${_scopeId}>Overdue</p><p class="text-3xl font-bold text-red-600"${_scopeId}>${ssrInterpolate(__props.stats.overdue_todos)}</p></div>`);
            _push2(ssrRenderComponent(unref(ExclamationTriangleIcon), { class: "w-12 h-12 text-red-600" }, null, _parent2, _scopeId));
            _push2(`</div></div></div>`);
            if (__props.insights.length > 0) {
              _push2(`<div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><h3 class="text-lg font-medium text-gray-900 mb-4"${_scopeId}>Insights</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}><!--[-->`);
              ssrRenderList(__props.insights, (insight) => {
                _push2(`<div class="flex items-start space-x-3 p-4 rounded-lg border border-gray-200"${_scopeId}><div class="${ssrRenderClass(["p-2 rounded-full", getInsightColor(insight.type)])}"${_scopeId}>`);
                ssrRenderVNode(_push2, createVNode(resolveDynamicComponent(getInsightIcon(insight.icon)), { class: "w-5 h-5" }, null), _parent2, _scopeId);
                _push2(`</div><div${_scopeId}><h4 class="font-medium text-gray-900"${_scopeId}>${ssrInterpolate(insight.title)}</h4><p class="text-sm text-gray-600"${_scopeId}>${ssrInterpolate(insight.message)}</p></div></div>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="grid grid-cols-1 lg:grid-cols-2 gap-6"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg"${_scopeId}><div class="p-6 border-b border-gray-200"${_scopeId}><div class="flex justify-between items-center"${_scopeId}><h3 class="text-lg font-medium text-gray-900"${_scopeId}>Recent Todos</h3>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("todos.index"),
              class: "text-sm text-primary-600 hover:text-primary-900"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`View all`);
                } else {
                  return [
                    createTextVNode("View all")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div><div class="divide-y divide-gray-200"${_scopeId}><!--[-->`);
            ssrRenderList(__props.recentTodos, (todo) => {
              _push2(`<div class="p-6"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div class="flex-1"${_scopeId}><h4 class="text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(todo.title)}</h4><p class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(todo.description)}</p><div class="mt-1 flex items-center space-x-2"${_scopeId}><span class="${ssrRenderClass(["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(todo.priority)])}"${_scopeId}>${ssrInterpolate(todo.priority)}</span>`);
              if (todo.category) {
                _push2(`<span class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(todo.category.name)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div><div class="ml-4"${_scopeId}>`);
              if (todo.is_completed) {
                _push2(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-5 h-5 text-green-600" }, null, _parent2, _scopeId));
              } else {
                _push2(ssrRenderComponent(unref(ClockIcon), { class: "w-5 h-5 text-gray-400" }, null, _parent2, _scopeId));
              }
              _push2(`</div></div></div>`);
            });
            _push2(`<!--]-->`);
            if (__props.recentTodos.length === 0) {
              _push2(`<div class="p-6 text-center text-gray-500"${_scopeId}> No todos yet. `);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("todos.create"),
                class: "text-primary-600 hover:text-primary-900"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Create your first todo`);
                  } else {
                    return [
                      createTextVNode("Create your first todo")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg"${_scopeId}><div class="p-6 border-b border-gray-200"${_scopeId}><h3 class="text-lg font-medium text-gray-900"${_scopeId}>Upcoming Todos</h3></div><div class="divide-y divide-gray-200"${_scopeId}><!--[-->`);
            ssrRenderList(__props.upcomingTodos, (todo) => {
              _push2(`<div class="p-6"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div class="flex-1"${_scopeId}><h4 class="text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(todo.title)}</h4><p class="text-sm text-gray-500"${_scopeId}>Due: ${ssrInterpolate(formatDate(todo.due_date))}</p><div class="mt-1"${_scopeId}><span class="${ssrRenderClass(["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(todo.priority)])}"${_scopeId}>${ssrInterpolate(todo.priority)}</span></div></div>`);
              _push2(ssrRenderComponent(unref(CalendarIcon), { class: "w-5 h-5 text-gray-400" }, null, _parent2, _scopeId));
              _push2(`</div></div>`);
            });
            _push2(`<!--]-->`);
            if (__props.upcomingTodos.length === 0) {
              _push2(`<div class="p-6 text-center text-gray-500"${_scopeId}> No upcoming todos </div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-6"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><h3 class="text-lg font-medium text-gray-900 mb-4"${_scopeId}>Priority Distribution</h3><div class="space-y-3"${_scopeId}><!--[-->`);
            ssrRenderList(__props.priorityDistribution, (count, priority) => {
              _push2(`<div class="flex items-center justify-between"${_scopeId}><div class="flex items-center space-x-2"${_scopeId}><span class="${ssrRenderClass(["w-3 h-3 rounded-full", getPriorityColor(priority).split(" ")[1]])}"${_scopeId}></span><span class="text-sm font-medium text-gray-900 capitalize"${_scopeId}>${ssrInterpolate(priority)}</span></div><span class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(count)}</span></div>`);
            });
            _push2(`<!--]--></div></div><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><h3 class="text-lg font-medium text-gray-900 mb-4"${_scopeId}>Categories</h3><div class="space-y-3"${_scopeId}><!--[-->`);
            ssrRenderList(__props.categoryStats, (category) => {
              _push2(`<div class="flex items-center justify-between"${_scopeId}><div class="flex items-center space-x-2"${_scopeId}><span style="${ssrRenderStyle({ backgroundColor: category.color })}" class="w-3 h-3 rounded-full"${_scopeId}></span><span class="text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(category.name)}</span></div><div class="text-right"${_scopeId}><div class="text-sm text-gray-900"${_scopeId}>${ssrInterpolate(category.pending)}/${ssrInterpolate(category.total)}</div><div class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(category.completion_rate)}% done</div></div></div>`);
            });
            _push2(`<!--]-->`);
            if (__props.categoryStats.length === 0) {
              _push2(`<div class="text-center text-gray-500"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(FolderIcon), { class: "w-12 h-12 mx-auto text-gray-300 mb-2" }, null, _parent2, _scopeId));
              _push2(`<p class="text-sm"${_scopeId}>No categories yet</p>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("categories.create"),
                class: "text-primary-600 hover:text-primary-900 text-sm"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Create a category`);
                  } else {
                    return [
                      createTextVNode("Create a category")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div>`);
            if (__props.activityData.length > 0) {
              _push2(`<div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><h3 class="text-lg font-medium text-gray-900 mb-4"${_scopeId}>Activity (Last 7 Days)</h3><div class="grid grid-cols-7 gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(__props.activityData, (day) => {
                _push2(`<div class="text-center"${_scopeId}><div class="text-xs text-gray-500 mb-1"${_scopeId}>${ssrInterpolate(day.day)}</div><div class="bg-gray-100 rounded px-2 py-1"${_scopeId}><div class="text-xs text-green-600"${_scopeId}>+${ssrInterpolate(day.completed)}</div><div class="text-xs text-blue-600"${_scopeId}>${ssrInterpolate(day.created)}</div></div></div>`);
              });
              _push2(`<!--]--></div><div class="mt-2 flex justify-center space-x-4 text-xs text-gray-500"${_scopeId}><div class="flex items-center"${_scopeId}><div class="w-2 h-2 bg-green-600 rounded mr-1"${_scopeId}></div> Completed </div><div class="flex items-center"${_scopeId}><div class="w-2 h-2 bg-blue-600 rounded mr-1"${_scopeId}></div> Created </div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-12" }, [
                createVNode("div", { class: "max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6" }, [
                  createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" }, [
                    createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6" }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", null, [
                          createVNode("p", { class: "text-sm font-medium text-gray-500" }, "Total Todos"),
                          createVNode("p", { class: "text-3xl font-bold text-gray-900" }, toDisplayString(__props.stats.total_todos), 1)
                        ]),
                        createVNode(unref(ArchiveBoxIcon), { class: "w-12 h-12 text-primary-600" })
                      ])
                    ]),
                    createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6" }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", null, [
                          createVNode("p", { class: "text-sm font-medium text-gray-500" }, "Completed"),
                          createVNode("p", { class: "text-3xl font-bold text-green-600" }, toDisplayString(__props.stats.completed_todos), 1),
                          createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(__props.stats.completion_rate) + "% rate", 1)
                        ]),
                        createVNode(unref(CheckCircleIcon), { class: "w-12 h-12 text-green-600" })
                      ])
                    ]),
                    createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6" }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", null, [
                          createVNode("p", { class: "text-sm font-medium text-gray-500" }, "Pending"),
                          createVNode("p", { class: "text-3xl font-bold text-blue-600" }, toDisplayString(__props.stats.pending_todos), 1)
                        ]),
                        createVNode(unref(ClockIcon), { class: "w-12 h-12 text-blue-600" })
                      ])
                    ]),
                    createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6" }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", null, [
                          createVNode("p", { class: "text-sm font-medium text-gray-500" }, "Overdue"),
                          createVNode("p", { class: "text-3xl font-bold text-red-600" }, toDisplayString(__props.stats.overdue_todos), 1)
                        ]),
                        createVNode(unref(ExclamationTriangleIcon), { class: "w-12 h-12 text-red-600" })
                      ])
                    ])
                  ]),
                  __props.insights.length > 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"
                  }, [
                    createVNode("h3", { class: "text-lg font-medium text-gray-900 mb-4" }, "Insights"),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(__props.insights, (insight) => {
                        return openBlock(), createBlock("div", {
                          key: insight.title,
                          class: "flex items-start space-x-3 p-4 rounded-lg border border-gray-200"
                        }, [
                          createVNode("div", {
                            class: ["p-2 rounded-full", getInsightColor(insight.type)]
                          }, [
                            (openBlock(), createBlock(resolveDynamicComponent(getInsightIcon(insight.icon)), { class: "w-5 h-5" }))
                          ], 2),
                          createVNode("div", null, [
                            createVNode("h4", { class: "font-medium text-gray-900" }, toDisplayString(insight.title), 1),
                            createVNode("p", { class: "text-sm text-gray-600" }, toDisplayString(insight.message), 1)
                          ])
                        ]);
                      }), 128))
                    ])
                  ])) : createCommentVNode("", true),
                  createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-6" }, [
                    createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg" }, [
                      createVNode("div", { class: "p-6 border-b border-gray-200" }, [
                        createVNode("div", { class: "flex justify-between items-center" }, [
                          createVNode("h3", { class: "text-lg font-medium text-gray-900" }, "Recent Todos"),
                          createVNode(unref(Link), {
                            href: _ctx.route("todos.index"),
                            class: "text-sm text-primary-600 hover:text-primary-900"
                          }, {
                            default: withCtx(() => [
                              createTextVNode("View all")
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ])
                      ]),
                      createVNode("div", { class: "divide-y divide-gray-200" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.recentTodos, (todo) => {
                          return openBlock(), createBlock("div", {
                            key: todo.id,
                            class: "p-6"
                          }, [
                            createVNode("div", { class: "flex items-center justify-between" }, [
                              createVNode("div", { class: "flex-1" }, [
                                createVNode("h4", { class: "text-sm font-medium text-gray-900" }, toDisplayString(todo.title), 1),
                                createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(todo.description), 1),
                                createVNode("div", { class: "mt-1 flex items-center space-x-2" }, [
                                  createVNode("span", {
                                    class: ["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(todo.priority)]
                                  }, toDisplayString(todo.priority), 3),
                                  todo.category ? (openBlock(), createBlock("span", {
                                    key: 0,
                                    class: "text-xs text-gray-500"
                                  }, toDisplayString(todo.category.name), 1)) : createCommentVNode("", true)
                                ])
                              ]),
                              createVNode("div", { class: "ml-4" }, [
                                todo.is_completed ? (openBlock(), createBlock(unref(CheckCircleIcon), {
                                  key: 0,
                                  class: "w-5 h-5 text-green-600"
                                })) : (openBlock(), createBlock(unref(ClockIcon), {
                                  key: 1,
                                  class: "w-5 h-5 text-gray-400"
                                }))
                              ])
                            ])
                          ]);
                        }), 128)),
                        __props.recentTodos.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "p-6 text-center text-gray-500"
                        }, [
                          createTextVNode(" No todos yet. "),
                          createVNode(unref(Link), {
                            href: _ctx.route("todos.create"),
                            class: "text-primary-600 hover:text-primary-900"
                          }, {
                            default: withCtx(() => [
                              createTextVNode("Create your first todo")
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ])) : createCommentVNode("", true)
                      ])
                    ]),
                    createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg" }, [
                      createVNode("div", { class: "p-6 border-b border-gray-200" }, [
                        createVNode("h3", { class: "text-lg font-medium text-gray-900" }, "Upcoming Todos")
                      ]),
                      createVNode("div", { class: "divide-y divide-gray-200" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.upcomingTodos, (todo) => {
                          return openBlock(), createBlock("div", {
                            key: todo.id,
                            class: "p-6"
                          }, [
                            createVNode("div", { class: "flex items-center justify-between" }, [
                              createVNode("div", { class: "flex-1" }, [
                                createVNode("h4", { class: "text-sm font-medium text-gray-900" }, toDisplayString(todo.title), 1),
                                createVNode("p", { class: "text-sm text-gray-500" }, "Due: " + toDisplayString(formatDate(todo.due_date)), 1),
                                createVNode("div", { class: "mt-1" }, [
                                  createVNode("span", {
                                    class: ["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(todo.priority)]
                                  }, toDisplayString(todo.priority), 3)
                                ])
                              ]),
                              createVNode(unref(CalendarIcon), { class: "w-5 h-5 text-gray-400" })
                            ])
                          ]);
                        }), 128)),
                        __props.upcomingTodos.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "p-6 text-center text-gray-500"
                        }, " No upcoming todos ")) : createCommentVNode("", true)
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-6" }, [
                    createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6" }, [
                      createVNode("h3", { class: "text-lg font-medium text-gray-900 mb-4" }, "Priority Distribution"),
                      createVNode("div", { class: "space-y-3" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.priorityDistribution, (count, priority) => {
                          return openBlock(), createBlock("div", {
                            key: priority,
                            class: "flex items-center justify-between"
                          }, [
                            createVNode("div", { class: "flex items-center space-x-2" }, [
                              createVNode("span", {
                                class: ["w-3 h-3 rounded-full", getPriorityColor(priority).split(" ")[1]]
                              }, null, 2),
                              createVNode("span", { class: "text-sm font-medium text-gray-900 capitalize" }, toDisplayString(priority), 1)
                            ]),
                            createVNode("span", { class: "text-sm text-gray-500" }, toDisplayString(count), 1)
                          ]);
                        }), 128))
                      ])
                    ]),
                    createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6" }, [
                      createVNode("h3", { class: "text-lg font-medium text-gray-900 mb-4" }, "Categories"),
                      createVNode("div", { class: "space-y-3" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.categoryStats, (category) => {
                          return openBlock(), createBlock("div", {
                            key: category.id,
                            class: "flex items-center justify-between"
                          }, [
                            createVNode("div", { class: "flex items-center space-x-2" }, [
                              createVNode("span", {
                                style: { backgroundColor: category.color },
                                class: "w-3 h-3 rounded-full"
                              }, null, 4),
                              createVNode("span", { class: "text-sm font-medium text-gray-900" }, toDisplayString(category.name), 1)
                            ]),
                            createVNode("div", { class: "text-right" }, [
                              createVNode("div", { class: "text-sm text-gray-900" }, toDisplayString(category.pending) + "/" + toDisplayString(category.total), 1),
                              createVNode("div", { class: "text-xs text-gray-500" }, toDisplayString(category.completion_rate) + "% done", 1)
                            ])
                          ]);
                        }), 128)),
                        __props.categoryStats.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-center text-gray-500"
                        }, [
                          createVNode(unref(FolderIcon), { class: "w-12 h-12 mx-auto text-gray-300 mb-2" }),
                          createVNode("p", { class: "text-sm" }, "No categories yet"),
                          createVNode(unref(Link), {
                            href: _ctx.route("categories.create"),
                            class: "text-primary-600 hover:text-primary-900 text-sm"
                          }, {
                            default: withCtx(() => [
                              createTextVNode("Create a category")
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ])) : createCommentVNode("", true)
                      ])
                    ])
                  ]),
                  __props.activityData.length > 0 ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"
                  }, [
                    createVNode("h3", { class: "text-lg font-medium text-gray-900 mb-4" }, "Activity (Last 7 Days)"),
                    createVNode("div", { class: "grid grid-cols-7 gap-2" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(__props.activityData, (day) => {
                        return openBlock(), createBlock("div", {
                          key: day.date,
                          class: "text-center"
                        }, [
                          createVNode("div", { class: "text-xs text-gray-500 mb-1" }, toDisplayString(day.day), 1),
                          createVNode("div", { class: "bg-gray-100 rounded px-2 py-1" }, [
                            createVNode("div", { class: "text-xs text-green-600" }, "+" + toDisplayString(day.completed), 1),
                            createVNode("div", { class: "text-xs text-blue-600" }, toDisplayString(day.created), 1)
                          ])
                        ]);
                      }), 128))
                    ]),
                    createVNode("div", { class: "mt-2 flex justify-center space-x-4 text-xs text-gray-500" }, [
                      createVNode("div", { class: "flex items-center" }, [
                        createVNode("div", { class: "w-2 h-2 bg-green-600 rounded mr-1" }),
                        createTextVNode(" Completed ")
                      ]),
                      createVNode("div", { class: "flex items-center" }, [
                        createVNode("div", { class: "w-2 h-2 bg-blue-600 rounded mr-1" }),
                        createTextVNode(" Created ")
                      ])
                    ])
                  ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Dashboard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};

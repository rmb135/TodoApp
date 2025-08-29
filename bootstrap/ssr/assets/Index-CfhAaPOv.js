import { ref, unref, withCtx, createVNode, createTextVNode, createBlock, createCommentVNode, openBlock, Fragment, renderList, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrRenderStyle, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-8TbwyeTu.js";
import { Head, Link, router } from "@inertiajs/vue3";
import { Bars3Icon, PencilIcon, TrashIcon, ClockIcon, CheckCircleIcon, FolderIcon, PlusIcon } from "@heroicons/vue/24/outline";
import "./ApplicationLogo-B2173abF.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Index",
  __ssrInlineRender: true,
  props: {
    categories: Array
  },
  setup(__props) {
    const props = __props;
    const isDragging = ref(false);
    const draggedItem = ref(null);
    const deleteCategory = (category) => {
      if (confirm(`Are you sure you want to delete the category "${category.name}"? Associated todos will be moved to uncategorized.`)) {
        router.delete(route("categories.destroy", category.id), {
          preserveScroll: true
        });
      }
    };
    const handleDragStart = (event, category) => {
      isDragging.value = true;
      draggedItem.value = category;
      event.dataTransfer.effectAllowed = "move";
    };
    const handleDragEnd = () => {
      isDragging.value = false;
      draggedItem.value = null;
    };
    const handleDragOver = (event) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
    };
    const handleDrop = (event, targetCategory) => {
      event.preventDefault();
      if (!draggedItem.value || draggedItem.value.id === targetCategory.id) {
        return;
      }
      const updatedCategories = [...props.categories];
      const draggedIndex = updatedCategories.findIndex((cat) => cat.id === draggedItem.value.id);
      const targetIndex = updatedCategories.findIndex((cat) => cat.id === targetCategory.id);
      const [draggedCategory] = updatedCategories.splice(draggedIndex, 1);
      updatedCategories.splice(targetIndex, 0, draggedCategory);
      const reorderedCategories = updatedCategories.map((category, index) => ({
        id: category.id,
        sort_order: index
      }));
      router.post(route("categories.reorder"), {
        categories: reorderedCategories
      }, {
        preserveScroll: true
      });
    };
    const getCompletionColor = (percentage) => {
      if (percentage >= 80) return "text-green-600 bg-green-100";
      if (percentage >= 50) return "text-yellow-600 bg-yellow-100";
      return "text-red-600 bg-red-100";
    };
    const formatPercentage = (percentage) => {
      return Math.round(percentage);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Categories" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-between items-center"${_scopeId}><div${_scopeId}><h2 class="text-xl font-semibold leading-tight text-gray-800"${_scopeId}> Categories </h2><p class="text-sm text-gray-600 mt-1"${_scopeId}> Organize your todos with categories </p></div>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("categories.create"),
              class: "inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300 disabled:opacity-25 transition ease-in-out duration-150"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(unref(PlusIcon), { class: "w-4 h-4 mr-2" }, null, _parent3, _scopeId2));
                  _push3(` Add Category `);
                } else {
                  return [
                    createVNode(unref(PlusIcon), { class: "w-4 h-4 mr-2" }),
                    createTextVNode(" Add Category ")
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
                  createVNode("h2", { class: "text-xl font-semibold leading-tight text-gray-800" }, " Categories "),
                  createVNode("p", { class: "text-sm text-gray-600 mt-1" }, " Organize your todos with categories ")
                ]),
                createVNode(unref(Link), {
                  href: _ctx.route("categories.create"),
                  class: "inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300 disabled:opacity-25 transition ease-in-out duration-150"
                }, {
                  default: withCtx(() => [
                    createVNode(unref(PlusIcon), { class: "w-4 h-4 mr-2" }),
                    createTextVNode(" Add Category ")
                  ]),
                  _: 1
                }, 8, ["href"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="py-12"${_scopeId}><div class="max-w-7xl mx-auto sm:px-6 lg:px-8"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg"${_scopeId}>`);
            if (__props.categories.length > 0) {
              _push2(`<div${_scopeId}><div class="px-6 py-4 border-b border-gray-200 bg-gray-50"${_scopeId}><p class="text-sm text-gray-600"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Bars3Icon), { class: "w-4 h-4 inline mr-1" }, null, _parent2, _scopeId));
              _push2(` Drag and drop categories to reorder them </p></div><div class="p-6"${_scopeId}><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"${_scopeId}><!--[-->`);
              ssrRenderList(__props.categories, (category) => {
                var _a, _b;
                _push2(`<div${ssrRenderAttr("draggable", true)} class="${ssrRenderClass([
                  "bg-white border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-200 cursor-move",
                  isDragging.value && ((_a = draggedItem.value) == null ? void 0 : _a.id) === category.id ? "opacity-50 transform rotate-3" : "",
                  isDragging.value && ((_b = draggedItem.value) == null ? void 0 : _b.id) !== category.id ? "border-dashed border-primary-300" : ""
                ])}"${_scopeId}><div class="flex items-center justify-between mb-4"${_scopeId}><div class="flex items-center space-x-3"${_scopeId}><div style="${ssrRenderStyle({ backgroundColor: category.color })}" class="w-4 h-4 rounded-full"${_scopeId}></div><h3 class="text-lg font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(category.name)}</h3></div><div class="flex items-center space-x-2"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("categories.edit", category.id),
                  class: "text-gray-400 hover:text-primary-600 transition-colors"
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
                _push2(`<button class="text-gray-400 hover:text-red-600 transition-colors"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(TrashIcon), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                _push2(`</button></div></div>`);
                if (category.description) {
                  _push2(`<p class="text-sm text-gray-600 mb-4"${_scopeId}>${ssrInterpolate(category.description)}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<div class="space-y-3"${_scopeId}><div class="flex items-center justify-between text-sm"${_scopeId}><div class="flex items-center space-x-4"${_scopeId}><div class="flex items-center space-x-1"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(ClockIcon), { class: "w-4 h-4 text-blue-500" }, null, _parent2, _scopeId));
                _push2(`<span class="text-gray-600"${_scopeId}>${ssrInterpolate(category.pending_todos_count)} pending</span></div><div class="flex items-center space-x-1"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-4 h-4 text-green-500" }, null, _parent2, _scopeId));
                _push2(`<span class="text-gray-600"${_scopeId}>${ssrInterpolate(category.completed_todos_count)} done</span></div></div><span class="text-gray-500"${_scopeId}>${ssrInterpolate(category.total_todos)} total</span></div>`);
                if (category.total_todos > 0) {
                  _push2(`<div class="space-y-2"${_scopeId}><div class="flex justify-between items-center"${_scopeId}><span class="text-xs text-gray-500"${_scopeId}>Progress</span><span class="${ssrRenderClass(["text-xs font-medium px-2 py-1 rounded-full", getCompletionColor(category.completion_percentage)])}"${_scopeId}>${ssrInterpolate(formatPercentage(category.completion_percentage))}% </span></div><div class="w-full bg-gray-200 rounded-full h-2"${_scopeId}><div style="${ssrRenderStyle({
                    width: `${category.completion_percentage}%`,
                    backgroundColor: category.color
                  })}" class="h-2 rounded-full transition-all duration-300"${_scopeId}></div></div></div>`);
                } else {
                  _push2(`<div class="text-center py-4"${_scopeId}>`);
                  _push2(ssrRenderComponent(unref(FolderIcon), { class: "w-8 h-8 mx-auto text-gray-300 mb-2" }, null, _parent2, _scopeId));
                  _push2(`<p class="text-xs text-gray-500"${_scopeId}>No todos in this category</p></div>`);
                }
                _push2(`</div><div class="mt-4 pt-4 border-t border-gray-200"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("categories.show", category.id),
                  class: "block w-full text-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` View Category `);
                    } else {
                      return [
                        createTextVNode(" View Category ")
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
              });
              _push2(`<!--]--></div></div></div>`);
            } else {
              _push2(`<div class="px-6 py-12 text-center"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(FolderIcon), { class: "w-12 h-12 mx-auto text-gray-300 mb-4" }, null, _parent2, _scopeId));
              _push2(`<h3 class="text-lg font-medium text-gray-900 mb-2"${_scopeId}>No categories yet</h3><p class="text-gray-500 mb-6"${_scopeId}> Create categories to better organize your todos and improve productivity. </p>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("categories.create"),
                class: "inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(unref(PlusIcon), { class: "w-4 h-4 mr-2" }, null, _parent3, _scopeId2));
                    _push3(` Create Category `);
                  } else {
                    return [
                      createVNode(unref(PlusIcon), { class: "w-4 h-4 mr-2" }),
                      createTextVNode(" Create Category ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            }
            _push2(`</div>`);
            if (__props.categories.length > 0) {
              _push2(`<div class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6"${_scopeId}><h3 class="text-sm font-medium text-blue-900 mb-2"${_scopeId}>💡 Tips for Categories</h3><ul class="text-sm text-blue-700 space-y-1"${_scopeId}><li${_scopeId}>• Use colors that make sense to you (e.g., red for urgent, green for personal)</li><li${_scopeId}>• Keep category names short and descriptive</li><li${_scopeId}>• Drag and drop to reorder categories by importance</li><li${_scopeId}>• Consider creating categories like &quot;Work&quot;, &quot;Personal&quot;, &quot;Urgent&quot;, &quot;Learning&quot;</li></ul></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-12" }, [
                createVNode("div", { class: "max-w-7xl mx-auto sm:px-6 lg:px-8" }, [
                  createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg" }, [
                    __props.categories.length > 0 ? (openBlock(), createBlock("div", { key: 0 }, [
                      createVNode("div", { class: "px-6 py-4 border-b border-gray-200 bg-gray-50" }, [
                        createVNode("p", { class: "text-sm text-gray-600" }, [
                          createVNode(unref(Bars3Icon), { class: "w-4 h-4 inline mr-1" }),
                          createTextVNode(" Drag and drop categories to reorder them ")
                        ])
                      ]),
                      createVNode("div", { class: "p-6" }, [
                        createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(__props.categories, (category) => {
                            var _a, _b;
                            return openBlock(), createBlock("div", {
                              key: category.id,
                              draggable: true,
                              onDragstart: ($event) => handleDragStart($event, category),
                              onDragend: handleDragEnd,
                              onDragover: handleDragOver,
                              onDrop: ($event) => handleDrop($event, category),
                              class: [
                                "bg-white border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-200 cursor-move",
                                isDragging.value && ((_a = draggedItem.value) == null ? void 0 : _a.id) === category.id ? "opacity-50 transform rotate-3" : "",
                                isDragging.value && ((_b = draggedItem.value) == null ? void 0 : _b.id) !== category.id ? "border-dashed border-primary-300" : ""
                              ]
                            }, [
                              createVNode("div", { class: "flex items-center justify-between mb-4" }, [
                                createVNode("div", { class: "flex items-center space-x-3" }, [
                                  createVNode("div", {
                                    style: { backgroundColor: category.color },
                                    class: "w-4 h-4 rounded-full"
                                  }, null, 4),
                                  createVNode("h3", { class: "text-lg font-semibold text-gray-900" }, toDisplayString(category.name), 1)
                                ]),
                                createVNode("div", { class: "flex items-center space-x-2" }, [
                                  createVNode(unref(Link), {
                                    href: _ctx.route("categories.edit", category.id),
                                    class: "text-gray-400 hover:text-primary-600 transition-colors"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(unref(PencilIcon), { class: "w-4 h-4" })
                                    ]),
                                    _: 2
                                  }, 1032, ["href"]),
                                  createVNode("button", {
                                    onClick: ($event) => deleteCategory(category),
                                    class: "text-gray-400 hover:text-red-600 transition-colors"
                                  }, [
                                    createVNode(unref(TrashIcon), { class: "w-4 h-4" })
                                  ], 8, ["onClick"])
                                ])
                              ]),
                              category.description ? (openBlock(), createBlock("p", {
                                key: 0,
                                class: "text-sm text-gray-600 mb-4"
                              }, toDisplayString(category.description), 1)) : createCommentVNode("", true),
                              createVNode("div", { class: "space-y-3" }, [
                                createVNode("div", { class: "flex items-center justify-between text-sm" }, [
                                  createVNode("div", { class: "flex items-center space-x-4" }, [
                                    createVNode("div", { class: "flex items-center space-x-1" }, [
                                      createVNode(unref(ClockIcon), { class: "w-4 h-4 text-blue-500" }),
                                      createVNode("span", { class: "text-gray-600" }, toDisplayString(category.pending_todos_count) + " pending", 1)
                                    ]),
                                    createVNode("div", { class: "flex items-center space-x-1" }, [
                                      createVNode(unref(CheckCircleIcon), { class: "w-4 h-4 text-green-500" }),
                                      createVNode("span", { class: "text-gray-600" }, toDisplayString(category.completed_todos_count) + " done", 1)
                                    ])
                                  ]),
                                  createVNode("span", { class: "text-gray-500" }, toDisplayString(category.total_todos) + " total", 1)
                                ]),
                                category.total_todos > 0 ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "space-y-2"
                                }, [
                                  createVNode("div", { class: "flex justify-between items-center" }, [
                                    createVNode("span", { class: "text-xs text-gray-500" }, "Progress"),
                                    createVNode("span", {
                                      class: ["text-xs font-medium px-2 py-1 rounded-full", getCompletionColor(category.completion_percentage)]
                                    }, toDisplayString(formatPercentage(category.completion_percentage)) + "% ", 3)
                                  ]),
                                  createVNode("div", { class: "w-full bg-gray-200 rounded-full h-2" }, [
                                    createVNode("div", {
                                      style: {
                                        width: `${category.completion_percentage}%`,
                                        backgroundColor: category.color
                                      },
                                      class: "h-2 rounded-full transition-all duration-300"
                                    }, null, 4)
                                  ])
                                ])) : (openBlock(), createBlock("div", {
                                  key: 1,
                                  class: "text-center py-4"
                                }, [
                                  createVNode(unref(FolderIcon), { class: "w-8 h-8 mx-auto text-gray-300 mb-2" }),
                                  createVNode("p", { class: "text-xs text-gray-500" }, "No todos in this category")
                                ]))
                              ]),
                              createVNode("div", { class: "mt-4 pt-4 border-t border-gray-200" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("categories.show", category.id),
                                  class: "block w-full text-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(" View Category ")
                                  ]),
                                  _: 2
                                }, 1032, ["href"])
                              ])
                            ], 42, ["onDragstart", "onDrop"]);
                          }), 128))
                        ])
                      ])
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "px-6 py-12 text-center"
                    }, [
                      createVNode(unref(FolderIcon), { class: "w-12 h-12 mx-auto text-gray-300 mb-4" }),
                      createVNode("h3", { class: "text-lg font-medium text-gray-900 mb-2" }, "No categories yet"),
                      createVNode("p", { class: "text-gray-500 mb-6" }, " Create categories to better organize your todos and improve productivity. "),
                      createVNode(unref(Link), {
                        href: _ctx.route("categories.create"),
                        class: "inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300"
                      }, {
                        default: withCtx(() => [
                          createVNode(unref(PlusIcon), { class: "w-4 h-4 mr-2" }),
                          createTextVNode(" Create Category ")
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ]))
                  ]),
                  __props.categories.length > 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6"
                  }, [
                    createVNode("h3", { class: "text-sm font-medium text-blue-900 mb-2" }, "💡 Tips for Categories"),
                    createVNode("ul", { class: "text-sm text-blue-700 space-y-1" }, [
                      createVNode("li", null, "• Use colors that make sense to you (e.g., red for urgent, green for personal)"),
                      createVNode("li", null, "• Keep category names short and descriptive"),
                      createVNode("li", null, "• Drag and drop to reorder categories by importance"),
                      createVNode("li", null, '• Consider creating categories like "Work", "Personal", "Urgent", "Learning"')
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Categories/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};

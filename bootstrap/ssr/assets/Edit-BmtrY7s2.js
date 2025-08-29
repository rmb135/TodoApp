import { ref, unref, withCtx, createTextVNode, createVNode, withModifiers, withDirectives, createBlock, createCommentVNode, vModelText, openBlock, toDisplayString, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrRenderStyle, ssrRenderList, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-8TbwyeTu.js";
import { useForm, Head, Link, router } from "@inertiajs/vue3";
import { ExclamationTriangleIcon, CheckIcon, SwatchIcon, ArrowLeftIcon } from "@heroicons/vue/24/outline";
import "./ApplicationLogo-B2173abF.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Edit",
  __ssrInlineRender: true,
  props: {
    category: Object
  },
  setup(__props) {
    const props = __props;
    const form = useForm({
      name: props.category.name,
      description: props.category.description || "",
      color: props.category.color
    });
    const colors = [
      "#3B82F6",
      // Blue
      "#10B981",
      // Emerald
      "#F59E0B",
      // Amber
      "#EF4444",
      // Red
      "#8B5CF6",
      // Violet
      "#EC4899",
      // Pink
      "#06B6D4",
      // Cyan
      "#84CC16",
      // Lime
      "#F97316",
      // Orange
      "#6366F1",
      // Indigo
      "#14B8A6",
      // Teal
      "#F43F5E"
      // Rose
    ];
    const isSubmitting = ref(false);
    const submit = () => {
      if (isSubmitting.value) return;
      isSubmitting.value = true;
      form.put(route("categories.update", props.category.id), {
        preserveScroll: true,
        onSuccess: () => {
          router.visit(route("categories.index"));
        },
        onError: () => {
          isSubmitting.value = false;
        },
        onFinish: () => {
          isSubmitting.value = false;
        }
      });
    };
    const selectColor = (color) => {
      form.color = color;
    };
    const generateRandomColor = () => {
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      form.color = randomColor;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Edit Category" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center space-x-4"${_scopeId}>`);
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
            _push2(`<div${_scopeId}><h2 class="text-xl font-semibold leading-tight text-gray-800"${_scopeId}> Edit Category </h2><p class="text-sm text-gray-600 mt-1"${_scopeId}> Update category details and organization </p></div></div>`);
          } else {
            return [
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
                createVNode("div", null, [
                  createVNode("h2", { class: "text-xl font-semibold leading-tight text-gray-800" }, " Edit Category "),
                  createVNode("p", { class: "text-sm text-gray-600 mt-1" }, " Update category details and organization ")
                ])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<div class="py-12"${_scopeId}><div class="max-w-2xl mx-auto sm:px-6 lg:px-8"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6"${_scopeId}><form class="space-y-6"${_scopeId}><div${_scopeId}><label for="name" class="block text-sm font-medium text-gray-700 mb-2"${_scopeId}> Category Name * </label><input id="name"${ssrRenderAttr("value", unref(form).name)} type="text" required maxlength="255" placeholder="e.g., Work, Personal, Urgent" class="${ssrRenderClass([{ "border-red-500 focus:border-red-500 focus:ring-red-500": unref(form).errors.name }, "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"])}"${_scopeId}>`);
            if (unref(form).errors.name) {
              _push2(`<div class="mt-1 text-sm text-red-600 flex items-center"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(ExclamationTriangleIcon), { class: "w-4 h-4 mr-1" }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(form).errors.name)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<p class="mt-1 text-xs text-gray-500"${_scopeId}> Keep it short and descriptive (max 255 characters) </p></div><div${_scopeId}><label for="description" class="block text-sm font-medium text-gray-700 mb-2"${_scopeId}> Description </label><textarea id="description" rows="3" maxlength="500" placeholder="Optional description for this category..." class="${ssrRenderClass([{ "border-red-500 focus:border-red-500 focus:ring-red-500": unref(form).errors.description }, "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"])}"${_scopeId}>${ssrInterpolate(unref(form).description)}</textarea>`);
            if (unref(form).errors.description) {
              _push2(`<div class="mt-1 text-sm text-red-600 flex items-center"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(ExclamationTriangleIcon), { class: "w-4 h-4 mr-1" }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(form).errors.description)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<p class="mt-1 text-xs text-gray-500"${_scopeId}>${ssrInterpolate(((_a = unref(form).description) == null ? void 0 : _a.length) || 0)}/500 characters </p></div><div${_scopeId}><div class="flex items-center justify-between mb-3"${_scopeId}><label class="block text-sm font-medium text-gray-700"${_scopeId}> Category Color * </label><button type="button" class="text-xs text-primary-600 hover:text-primary-700 font-medium"${_scopeId}> Random Color </button></div><div class="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg"${_scopeId}><div style="${ssrRenderStyle({ backgroundColor: unref(form).color })}" class="w-8 h-8 rounded-full border-2 border-white shadow-sm"${_scopeId}></div><div${_scopeId}><p class="text-sm font-medium text-gray-900"${_scopeId}>Selected Color</p><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(form).color)}</p></div></div><div class="grid grid-cols-6 gap-3"${_scopeId}><!--[-->`);
            ssrRenderList(colors, (color) => {
              _push2(`<button type="button" style="${ssrRenderStyle({ backgroundColor: color })}" class="${ssrRenderClass([
                "w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500",
                unref(form).color === color ? "border-gray-800 shadow-lg" : "border-white shadow-sm"
              ])}"${_scopeId}>`);
              if (unref(form).color === color) {
                _push2(ssrRenderComponent(unref(CheckIcon), { class: "w-5 h-5 text-white mx-auto" }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</button>`);
            });
            _push2(`<!--]--></div>`);
            if (unref(form).errors.color) {
              _push2(`<div class="mt-2 text-sm text-red-600 flex items-center"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(ExclamationTriangleIcon), { class: "w-4 h-4 mr-1" }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(unref(form).errors.color)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="bg-gray-50 rounded-lg p-4"${_scopeId}><h4 class="text-sm font-medium text-gray-700 mb-3"${_scopeId}>Preview</h4><div class="bg-white border border-gray-200 rounded-lg p-4"${_scopeId}><div class="flex items-center space-x-3"${_scopeId}><div style="${ssrRenderStyle({ backgroundColor: unref(form).color })}" class="w-4 h-4 rounded-full"${_scopeId}></div><div${_scopeId}><h3 class="text-base font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(unref(form).name || "Category Name")}</h3>`);
            if (unref(form).description) {
              _push2(`<p class="text-sm text-gray-600 mt-1"${_scopeId}>${ssrInterpolate(unref(form).description)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div></div><div class="flex items-center justify-between pt-6 border-t border-gray-200"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("categories.index"),
              class: "text-sm text-gray-600 hover:text-gray-900 transition-colors"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Cancel `);
                } else {
                  return [
                    createTextVNode(" Cancel ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="flex items-center space-x-3"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("categories.show", __props.category.id),
              class: "inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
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
              _: 1
            }, _parent2, _scopeId));
            _push2(`<button type="submit"${ssrIncludeBooleanAttr(unref(form).processing || isSubmitting.value || !unref(form).name.trim()) ? " disabled" : ""} class="inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300 disabled:opacity-25 transition ease-in-out duration-150"${_scopeId}>`);
            if (!unref(form).processing && !isSubmitting.value) {
              _push2(ssrRenderComponent(unref(SwatchIcon), { class: "w-4 h-4 mr-2" }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (unref(form).processing || isSubmitting.value) {
              _push2(`<div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"${_scopeId}></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(` ${ssrInterpolate(unref(form).processing || isSubmitting.value ? "Updating..." : "Update Category")}</button></div></div></form></div><div class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6"${_scopeId}><h3 class="text-sm font-medium text-blue-900 mb-2"${_scopeId}>💡 Category Tips</h3><ul class="text-sm text-blue-700 space-y-1"${_scopeId}><li${_scopeId}>• Choose a color that represents the category&#39;s theme or priority</li><li${_scopeId}>• Keep names short but descriptive for better organization</li><li${_scopeId}>• Use descriptions to clarify the category&#39;s purpose</li><li${_scopeId}>• Consider your workflow when naming categories</li></ul></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-12" }, [
                createVNode("div", { class: "max-w-2xl mx-auto sm:px-6 lg:px-8" }, [
                  createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg p-6" }, [
                    createVNode("form", {
                      onSubmit: withModifiers(submit, ["prevent"]),
                      class: "space-y-6"
                    }, [
                      createVNode("div", null, [
                        createVNode("label", {
                          for: "name",
                          class: "block text-sm font-medium text-gray-700 mb-2"
                        }, " Category Name * "),
                        withDirectives(createVNode("input", {
                          id: "name",
                          "onUpdate:modelValue": ($event) => unref(form).name = $event,
                          type: "text",
                          required: "",
                          maxlength: "255",
                          class: ["block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500", { "border-red-500 focus:border-red-500 focus:ring-red-500": unref(form).errors.name }],
                          placeholder: "e.g., Work, Personal, Urgent"
                        }, null, 10, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).name]
                        ]),
                        unref(form).errors.name ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "mt-1 text-sm text-red-600 flex items-center"
                        }, [
                          createVNode(unref(ExclamationTriangleIcon), { class: "w-4 h-4 mr-1" }),
                          createTextVNode(" " + toDisplayString(unref(form).errors.name), 1)
                        ])) : createCommentVNode("", true),
                        createVNode("p", { class: "mt-1 text-xs text-gray-500" }, " Keep it short and descriptive (max 255 characters) ")
                      ]),
                      createVNode("div", null, [
                        createVNode("label", {
                          for: "description",
                          class: "block text-sm font-medium text-gray-700 mb-2"
                        }, " Description "),
                        withDirectives(createVNode("textarea", {
                          id: "description",
                          "onUpdate:modelValue": ($event) => unref(form).description = $event,
                          rows: "3",
                          maxlength: "500",
                          class: ["block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500", { "border-red-500 focus:border-red-500 focus:ring-red-500": unref(form).errors.description }],
                          placeholder: "Optional description for this category..."
                        }, null, 10, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).description]
                        ]),
                        unref(form).errors.description ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "mt-1 text-sm text-red-600 flex items-center"
                        }, [
                          createVNode(unref(ExclamationTriangleIcon), { class: "w-4 h-4 mr-1" }),
                          createTextVNode(" " + toDisplayString(unref(form).errors.description), 1)
                        ])) : createCommentVNode("", true),
                        createVNode("p", { class: "mt-1 text-xs text-gray-500" }, toDisplayString(((_b = unref(form).description) == null ? void 0 : _b.length) || 0) + "/500 characters ", 1)
                      ]),
                      createVNode("div", null, [
                        createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                          createVNode("label", { class: "block text-sm font-medium text-gray-700" }, " Category Color * "),
                          createVNode("button", {
                            type: "button",
                            onClick: generateRandomColor,
                            class: "text-xs text-primary-600 hover:text-primary-700 font-medium"
                          }, " Random Color ")
                        ]),
                        createVNode("div", { class: "flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg" }, [
                          createVNode("div", {
                            style: { backgroundColor: unref(form).color },
                            class: "w-8 h-8 rounded-full border-2 border-white shadow-sm"
                          }, null, 4),
                          createVNode("div", null, [
                            createVNode("p", { class: "text-sm font-medium text-gray-900" }, "Selected Color"),
                            createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(unref(form).color), 1)
                          ])
                        ]),
                        createVNode("div", { class: "grid grid-cols-6 gap-3" }, [
                          (openBlock(), createBlock(Fragment, null, renderList(colors, (color) => {
                            return createVNode("button", {
                              key: color,
                              type: "button",
                              onClick: ($event) => selectColor(color),
                              style: { backgroundColor: color },
                              class: [
                                "w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500",
                                unref(form).color === color ? "border-gray-800 shadow-lg" : "border-white shadow-sm"
                              ]
                            }, [
                              unref(form).color === color ? (openBlock(), createBlock(unref(CheckIcon), {
                                key: 0,
                                class: "w-5 h-5 text-white mx-auto"
                              })) : createCommentVNode("", true)
                            ], 14, ["onClick"]);
                          }), 64))
                        ]),
                        unref(form).errors.color ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "mt-2 text-sm text-red-600 flex items-center"
                        }, [
                          createVNode(unref(ExclamationTriangleIcon), { class: "w-4 h-4 mr-1" }),
                          createTextVNode(" " + toDisplayString(unref(form).errors.color), 1)
                        ])) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "bg-gray-50 rounded-lg p-4" }, [
                        createVNode("h4", { class: "text-sm font-medium text-gray-700 mb-3" }, "Preview"),
                        createVNode("div", { class: "bg-white border border-gray-200 rounded-lg p-4" }, [
                          createVNode("div", { class: "flex items-center space-x-3" }, [
                            createVNode("div", {
                              style: { backgroundColor: unref(form).color },
                              class: "w-4 h-4 rounded-full"
                            }, null, 4),
                            createVNode("div", null, [
                              createVNode("h3", { class: "text-base font-semibold text-gray-900" }, toDisplayString(unref(form).name || "Category Name"), 1),
                              unref(form).description ? (openBlock(), createBlock("p", {
                                key: 0,
                                class: "text-sm text-gray-600 mt-1"
                              }, toDisplayString(unref(form).description), 1)) : createCommentVNode("", true)
                            ])
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "flex items-center justify-between pt-6 border-t border-gray-200" }, [
                        createVNode(unref(Link), {
                          href: _ctx.route("categories.index"),
                          class: "text-sm text-gray-600 hover:text-gray-900 transition-colors"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Cancel ")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode("div", { class: "flex items-center space-x-3" }, [
                          createVNode(unref(Link), {
                            href: _ctx.route("categories.show", __props.category.id),
                            class: "inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" View Category ")
                            ]),
                            _: 1
                          }, 8, ["href"]),
                          createVNode("button", {
                            type: "submit",
                            disabled: unref(form).processing || isSubmitting.value || !unref(form).name.trim(),
                            class: "inline-flex items-center px-4 py-2 bg-primary-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-primary-700 active:bg-primary-900 focus:outline-none focus:border-primary-900 focus:ring ring-primary-300 disabled:opacity-25 transition ease-in-out duration-150"
                          }, [
                            !unref(form).processing && !isSubmitting.value ? (openBlock(), createBlock(unref(SwatchIcon), {
                              key: 0,
                              class: "w-4 h-4 mr-2"
                            })) : createCommentVNode("", true),
                            unref(form).processing || isSubmitting.value ? (openBlock(), createBlock("div", {
                              key: 1,
                              class: "animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                            })) : createCommentVNode("", true),
                            createTextVNode(" " + toDisplayString(unref(form).processing || isSubmitting.value ? "Updating..." : "Update Category"), 1)
                          ], 8, ["disabled"])
                        ])
                      ])
                    ], 32)
                  ]),
                  createVNode("div", { class: "mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6" }, [
                    createVNode("h3", { class: "text-sm font-medium text-blue-900 mb-2" }, "💡 Category Tips"),
                    createVNode("ul", { class: "text-sm text-blue-700 space-y-1" }, [
                      createVNode("li", null, "• Choose a color that represents the category's theme or priority"),
                      createVNode("li", null, "• Keep names short but descriptive for better organization"),
                      createVNode("li", null, "• Use descriptions to clarify the category's purpose"),
                      createVNode("li", null, "• Consider your workflow when naming categories")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Categories/Edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};

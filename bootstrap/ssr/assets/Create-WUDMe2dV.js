import { ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, withModifiers, createBlock, createCommentVNode, withDirectives, vModelText, openBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderStyle, ssrRenderList, ssrRenderAttr } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-8TbwyeTu.js";
import { useForm, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$2, a as _sfc_main$3, b as _sfc_main$4 } from "./TextInput-SoXY5mdM.js";
import { P as PrimaryButton } from "./PrimaryButton-CIooT64n.js";
import { EyeIcon } from "@heroicons/vue/24/outline";
import "./ApplicationLogo-B2173abF.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Create",
  __ssrInlineRender: true,
  setup(__props) {
    const form = useForm({
      name: "",
      description: "",
      color: "#3b82f6",
      sort_order: ""
    });
    const isSubmitting = ref(false);
    const colorOptions = [
      "#3b82f6",
      // Blue
      "#ef4444",
      // Red
      "#10b981",
      // Green
      "#f59e0b",
      // Yellow
      "#8b5cf6",
      // Purple
      "#f97316",
      // Orange
      "#06b6d4",
      // Cyan
      "#84cc16",
      // Lime
      "#ec4899",
      // Pink
      "#6b7280",
      // Gray
      "#0891b2",
      // Sky
      "#7c3aed"
      // Violet
    ];
    const selectColor = (color) => {
      form.color = color;
    };
    const submit = () => {
      isSubmitting.value = true;
      form.post(route("categories.store"), {
        onSuccess: () => {
        },
        onError: () => {
          isSubmitting.value = false;
        },
        onFinish: () => {
          isSubmitting.value = false;
        }
      });
    };
    const descriptionCharCount = ref(0);
    const updateCharCount = () => {
      descriptionCharCount.value = form.description.length;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Create Category" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><h2 class="text-xl font-semibold leading-tight text-gray-800"${_scopeId}> Create Category </h2><p class="text-sm text-gray-600 mt-1"${_scopeId}> Add a new category to organize your todos </p></div>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("categories.index"),
              class: "text-gray-600 hover:text-gray-900"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` ← Back to Categories `);
                } else {
                  return [
                    createTextVNode(" ← Back to Categories ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between" }, [
                createVNode("div", null, [
                  createVNode("h2", { class: "text-xl font-semibold leading-tight text-gray-800" }, " Create Category "),
                  createVNode("p", { class: "text-sm text-gray-600 mt-1" }, " Add a new category to organize your todos ")
                ]),
                createVNode(unref(Link), {
                  href: _ctx.route("categories.index"),
                  class: "text-gray-600 hover:text-gray-900"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" ← Back to Categories ")
                  ]),
                  _: 1
                }, 8, ["href"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="py-12"${_scopeId}><div class="max-w-2xl mx-auto sm:px-6 lg:px-8"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg"${_scopeId}><form class="p-6 space-y-6"${_scopeId}><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              for: "name",
              value: "Category Name",
              required: ""
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              id: "name",
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              type: "text",
              class: "mt-1 block w-full",
              placeholder: "Enter category name...",
              autocomplete: "off",
              autofocus: "",
              required: ""
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.name
            }, null, _parent2, _scopeId));
            _push2(`<p class="mt-1 text-xs text-gray-500"${_scopeId}> Choose a descriptive name that will help you organize your todos </p></div><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              for: "description",
              value: "Description"
            }, null, _parent2, _scopeId));
            _push2(`<div class="mt-1"${_scopeId}><textarea id="description" rows="3" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500" placeholder="Describe what this category is for..."${_scopeId}>${ssrInterpolate(unref(form).description)}</textarea><div class="mt-1 flex justify-end"${_scopeId}><span class="${ssrRenderClass(["text-xs", descriptionCharCount.value > 500 ? "text-red-500" : "text-gray-500"])}"${_scopeId}>${ssrInterpolate(descriptionCharCount.value)}/500 characters </span></div></div>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.description
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              value: "Color",
              required: ""
            }, null, _parent2, _scopeId));
            _push2(`<div class="mt-2 space-y-4"${_scopeId}><div class="flex items-center space-x-3"${_scopeId}><div style="${ssrRenderStyle({ backgroundColor: unref(form).color })}" class="w-8 h-8 rounded-full border-2 border-gray-300"${_scopeId}></div><div${_scopeId}><p class="text-sm font-medium text-gray-700"${_scopeId}>Selected Color</p><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(form).color)}</p></div></div><div${_scopeId}><p class="text-sm font-medium text-gray-700 mb-2"${_scopeId}>Choose a color:</p><div class="grid grid-cols-6 gap-2"${_scopeId}><!--[-->`);
            ssrRenderList(colorOptions, (color) => {
              _push2(`<button type="button" style="${ssrRenderStyle({ backgroundColor: color })}" class="${ssrRenderClass([
                "w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-110",
                unref(form).color === color ? "border-gray-900 ring-2 ring-gray-300" : "border-gray-300"
              ])}"${_scopeId}><span class="sr-only"${_scopeId}>Select ${ssrInterpolate(color)}</span></button>`);
            });
            _push2(`<!--]--></div></div><div${_scopeId}><div class="flex items-center space-x-2"${_scopeId}><input${ssrRenderAttr("value", unref(form).color)} type="color" class="h-10 w-16 border border-gray-300 rounded cursor-pointer"${_scopeId}><div class="flex-1"${_scopeId}><input${ssrRenderAttr("value", unref(form).color)} type="text" placeholder="#3b82f6" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"${_scopeId}></div></div><p class="mt-1 text-xs text-gray-500"${_scopeId}> Or enter a custom hex color code </p></div></div>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.color
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              for: "sort_order",
              value: "Sort Order"
            }, null, _parent2, _scopeId));
            _push2(`<input id="sort_order"${ssrRenderAttr("value", unref(form).sort_order)} type="number" min="0" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500" placeholder="Leave empty for automatic ordering"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.sort_order
            }, null, _parent2, _scopeId));
            _push2(`<p class="mt-1 text-xs text-gray-500"${_scopeId}> Lower numbers appear first. Leave empty to add at the end. </p></div>`);
            if (unref(form).name) {
              _push2(`<div class="border border-gray-200 rounded-lg p-4 bg-gray-50"${_scopeId}><h4 class="text-sm font-medium text-gray-900 mb-3 flex items-center"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(EyeIcon), { class: "w-4 h-4 mr-2" }, null, _parent2, _scopeId));
              _push2(` Preview </h4><div class="bg-white border border-gray-200 rounded-lg p-4"${_scopeId}><div class="flex items-center space-x-3 mb-2"${_scopeId}><div style="${ssrRenderStyle({ backgroundColor: unref(form).color })}" class="w-4 h-4 rounded-full"${_scopeId}></div><h3 class="text-lg font-semibold text-gray-900"${_scopeId}>${ssrInterpolate(unref(form).name)}</h3></div>`);
              if (unref(form).description) {
                _push2(`<p class="text-sm text-gray-600"${_scopeId}>${ssrInterpolate(unref(form).description)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="mt-3 flex items-center space-x-4 text-sm text-gray-500"${_scopeId}><span${_scopeId}>0 pending</span><span${_scopeId}>0 completed</span><span${_scopeId}>0 total</span></div><div class="mt-2"${_scopeId}><div class="w-full bg-gray-200 rounded-full h-2"${_scopeId}><div class="h-2 rounded-full w-0" style="${ssrRenderStyle({ backgroundColor: unref(form).color })}"${_scopeId}></div></div></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("categories.index"),
              class: "inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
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
            _push2(ssrRenderComponent(PrimaryButton, {
              type: "submit",
              class: { "opacity-25": unref(form).processing || isSubmitting.value },
              disabled: unref(form).processing || isSubmitting.value
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(isSubmitting.value ? "Creating..." : "Create Category")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isSubmitting.value ? "Creating..." : "Create Category"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form></div><div class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4"${_scopeId}><h3 class="text-sm font-medium text-blue-900 mb-2"${_scopeId}>💡 Category Tips</h3><ul class="text-sm text-blue-700 space-y-1"${_scopeId}><li${_scopeId}>• Use descriptive names like &quot;Work Projects&quot;, &quot;Personal Goals&quot;, or &quot;Urgent Tasks&quot;</li><li${_scopeId}>• Choose colors that make sense to you (e.g., red for urgent, green for personal)</li><li${_scopeId}>• Keep names short but meaningful for easy identification</li><li${_scopeId}>• You can always edit the category later if needed</li></ul></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-12" }, [
                createVNode("div", { class: "max-w-2xl mx-auto sm:px-6 lg:px-8" }, [
                  createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg" }, [
                    createVNode("form", {
                      onSubmit: withModifiers(submit, ["prevent"]),
                      class: "p-6 space-y-6"
                    }, [
                      createVNode("div", null, [
                        createVNode(_sfc_main$2, {
                          for: "name",
                          value: "Category Name",
                          required: ""
                        }),
                        createVNode(_sfc_main$3, {
                          id: "name",
                          modelValue: unref(form).name,
                          "onUpdate:modelValue": ($event) => unref(form).name = $event,
                          type: "text",
                          class: "mt-1 block w-full",
                          placeholder: "Enter category name...",
                          autocomplete: "off",
                          autofocus: "",
                          required: ""
                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode(_sfc_main$4, {
                          class: "mt-2",
                          message: unref(form).errors.name
                        }, null, 8, ["message"]),
                        createVNode("p", { class: "mt-1 text-xs text-gray-500" }, " Choose a descriptive name that will help you organize your todos ")
                      ]),
                      createVNode("div", null, [
                        createVNode(_sfc_main$2, {
                          for: "description",
                          value: "Description"
                        }),
                        createVNode("div", { class: "mt-1" }, [
                          withDirectives(createVNode("textarea", {
                            id: "description",
                            "onUpdate:modelValue": ($event) => unref(form).description = $event,
                            onInput: updateCharCount,
                            rows: "3",
                            class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500",
                            placeholder: "Describe what this category is for..."
                          }, null, 40, ["onUpdate:modelValue"]), [
                            [vModelText, unref(form).description]
                          ]),
                          createVNode("div", { class: "mt-1 flex justify-end" }, [
                            createVNode("span", {
                              class: ["text-xs", descriptionCharCount.value > 500 ? "text-red-500" : "text-gray-500"]
                            }, toDisplayString(descriptionCharCount.value) + "/500 characters ", 3)
                          ])
                        ]),
                        createVNode(_sfc_main$4, {
                          class: "mt-2",
                          message: unref(form).errors.description
                        }, null, 8, ["message"])
                      ]),
                      createVNode("div", null, [
                        createVNode(_sfc_main$2, {
                          value: "Color",
                          required: ""
                        }),
                        createVNode("div", { class: "mt-2 space-y-4" }, [
                          createVNode("div", { class: "flex items-center space-x-3" }, [
                            createVNode("div", {
                              style: { backgroundColor: unref(form).color },
                              class: "w-8 h-8 rounded-full border-2 border-gray-300"
                            }, null, 4),
                            createVNode("div", null, [
                              createVNode("p", { class: "text-sm font-medium text-gray-700" }, "Selected Color"),
                              createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(unref(form).color), 1)
                            ])
                          ]),
                          createVNode("div", null, [
                            createVNode("p", { class: "text-sm font-medium text-gray-700 mb-2" }, "Choose a color:"),
                            createVNode("div", { class: "grid grid-cols-6 gap-2" }, [
                              (openBlock(), createBlock(Fragment, null, renderList(colorOptions, (color) => {
                                return createVNode("button", {
                                  key: color,
                                  type: "button",
                                  onClick: ($event) => selectColor(color),
                                  style: { backgroundColor: color },
                                  class: [
                                    "w-10 h-10 rounded-full border-2 transition-all duration-200 hover:scale-110",
                                    unref(form).color === color ? "border-gray-900 ring-2 ring-gray-300" : "border-gray-300"
                                  ]
                                }, [
                                  createVNode("span", { class: "sr-only" }, "Select " + toDisplayString(color), 1)
                                ], 14, ["onClick"]);
                              }), 64))
                            ])
                          ]),
                          createVNode("div", null, [
                            createVNode("div", { class: "flex items-center space-x-2" }, [
                              withDirectives(createVNode("input", {
                                "onUpdate:modelValue": ($event) => unref(form).color = $event,
                                type: "color",
                                class: "h-10 w-16 border border-gray-300 rounded cursor-pointer"
                              }, null, 8, ["onUpdate:modelValue"]), [
                                [vModelText, unref(form).color]
                              ]),
                              createVNode("div", { class: "flex-1" }, [
                                withDirectives(createVNode("input", {
                                  "onUpdate:modelValue": ($event) => unref(form).color = $event,
                                  type: "text",
                                  placeholder: "#3b82f6",
                                  class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm"
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, unref(form).color]
                                ])
                              ])
                            ]),
                            createVNode("p", { class: "mt-1 text-xs text-gray-500" }, " Or enter a custom hex color code ")
                          ])
                        ]),
                        createVNode(_sfc_main$4, {
                          class: "mt-2",
                          message: unref(form).errors.color
                        }, null, 8, ["message"])
                      ]),
                      createVNode("div", null, [
                        createVNode(_sfc_main$2, {
                          for: "sort_order",
                          value: "Sort Order"
                        }),
                        withDirectives(createVNode("input", {
                          id: "sort_order",
                          "onUpdate:modelValue": ($event) => unref(form).sort_order = $event,
                          type: "number",
                          min: "0",
                          class: "mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500",
                          placeholder: "Leave empty for automatic ordering"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).sort_order]
                        ]),
                        createVNode(_sfc_main$4, {
                          class: "mt-2",
                          message: unref(form).errors.sort_order
                        }, null, 8, ["message"]),
                        createVNode("p", { class: "mt-1 text-xs text-gray-500" }, " Lower numbers appear first. Leave empty to add at the end. ")
                      ]),
                      unref(form).name ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "border border-gray-200 rounded-lg p-4 bg-gray-50"
                      }, [
                        createVNode("h4", { class: "text-sm font-medium text-gray-900 mb-3 flex items-center" }, [
                          createVNode(unref(EyeIcon), { class: "w-4 h-4 mr-2" }),
                          createTextVNode(" Preview ")
                        ]),
                        createVNode("div", { class: "bg-white border border-gray-200 rounded-lg p-4" }, [
                          createVNode("div", { class: "flex items-center space-x-3 mb-2" }, [
                            createVNode("div", {
                              style: { backgroundColor: unref(form).color },
                              class: "w-4 h-4 rounded-full"
                            }, null, 4),
                            createVNode("h3", { class: "text-lg font-semibold text-gray-900" }, toDisplayString(unref(form).name), 1)
                          ]),
                          unref(form).description ? (openBlock(), createBlock("p", {
                            key: 0,
                            class: "text-sm text-gray-600"
                          }, toDisplayString(unref(form).description), 1)) : createCommentVNode("", true),
                          createVNode("div", { class: "mt-3 flex items-center space-x-4 text-sm text-gray-500" }, [
                            createVNode("span", null, "0 pending"),
                            createVNode("span", null, "0 completed"),
                            createVNode("span", null, "0 total")
                          ]),
                          createVNode("div", { class: "mt-2" }, [
                            createVNode("div", { class: "w-full bg-gray-200 rounded-full h-2" }, [
                              createVNode("div", {
                                class: "h-2 rounded-full w-0",
                                style: { backgroundColor: unref(form).color }
                              }, null, 4)
                            ])
                          ])
                        ])
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "flex items-center justify-end space-x-3 pt-6 border-t border-gray-200" }, [
                        createVNode(unref(Link), {
                          href: _ctx.route("categories.index"),
                          class: "inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Cancel ")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode(PrimaryButton, {
                          type: "submit",
                          class: { "opacity-25": unref(form).processing || isSubmitting.value },
                          disabled: unref(form).processing || isSubmitting.value
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(isSubmitting.value ? "Creating..." : "Create Category"), 1)
                          ]),
                          _: 1
                        }, 8, ["class", "disabled"])
                      ])
                    ], 32)
                  ]),
                  createVNode("div", { class: "mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4" }, [
                    createVNode("h3", { class: "text-sm font-medium text-blue-900 mb-2" }, "💡 Category Tips"),
                    createVNode("ul", { class: "text-sm text-blue-700 space-y-1" }, [
                      createVNode("li", null, '• Use descriptive names like "Work Projects", "Personal Goals", or "Urgent Tasks"'),
                      createVNode("li", null, "• Choose colors that make sense to you (e.g., red for urgent, green for personal)"),
                      createVNode("li", null, "• Keep names short but meaningful for easy identification"),
                      createVNode("li", null, "• You can always edit the category later if needed")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Categories/Create.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};

import { ref, watch, unref, withCtx, createTextVNode, toDisplayString, createVNode, createBlock, openBlock, withModifiers, createCommentVNode, withDirectives, vModelText, Fragment, renderList, vModelSelect, vModelCheckbox, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderAttr } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-8TbwyeTu.js";
import { useForm, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$2, a as _sfc_main$3, b as _sfc_main$4 } from "./TextInput-SoXY5mdM.js";
import { P as PrimaryButton } from "./PrimaryButton-CIooT64n.js";
import "./SecondaryButton-LDrkuGEt.js";
import { CheckCircleIcon, ClockIcon, CalendarIcon, TagIcon, PlusIcon, XMarkIcon } from "@heroicons/vue/24/outline";
import "./ApplicationLogo-B2173abF.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Edit",
  __ssrInlineRender: true,
  props: {
    todo: Object,
    categories: Array,
    priorities: Object
  },
  setup(__props) {
    const props = __props;
    const form = useForm({
      title: props.todo.title,
      description: props.todo.description || "",
      category_id: props.todo.category_id || "",
      priority: props.todo.priority,
      due_date: props.todo.due_date ? formatDateTimeLocal(props.todo.due_date) : "",
      is_completed: props.todo.is_completed,
      tags: props.todo.tags || []
    });
    const newTag = ref("");
    const isSubmitting = ref(false);
    const addTag = () => {
      const tag = newTag.value.trim();
      if (tag && !form.tags.includes(tag)) {
        form.tags.push(tag);
        newTag.value = "";
      }
    };
    const removeTag = (index) => {
      form.tags.splice(index, 1);
    };
    const handleTagKeyPress = (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        addTag();
      } else if (event.key === "," || event.key === ";") {
        event.preventDefault();
        addTag();
      }
    };
    const submit = () => {
      isSubmitting.value = true;
      form.put(route("todos.update", props.todo.id), {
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
    function formatDateTimeLocal(date) {
      if (!date) return "";
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const hours = String(d.getHours()).padStart(2, "0");
      const minutes = String(d.getMinutes()).padStart(2, "0");
      return `${year}-${month}-${day}T${hours}:${minutes}`;
    }
    const getPriorityColor = (priority) => {
      const colors = {
        high: "text-red-600 bg-red-100 border-red-200",
        medium: "text-yellow-600 bg-yellow-100 border-yellow-200",
        low: "text-green-600 bg-green-100 border-green-200"
      };
      return colors[priority] || "text-gray-600 bg-gray-100 border-gray-200";
    };
    const descriptionCharCount = ref(form.description.length);
    watch(() => form.description, (value) => {
      descriptionCharCount.value = value.length;
    });
    const formatDisplayDate = (dateString) => {
      if (!dateString) return "";
      return new Date(dateString).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
      });
    };
    const toggleCompletion = () => {
      form.is_completed = !form.is_completed;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Edit Todo" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><h2 class="text-xl font-semibold leading-tight text-gray-800"${_scopeId}> Edit Todo </h2><p class="text-sm text-gray-600 mt-1"${_scopeId}> Update your todo item </p></div><div class="flex items-center space-x-3"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("todos.show", __props.todo.id),
              class: "text-gray-600 hover:text-gray-900"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` View `);
                } else {
                  return [
                    createTextVNode(" View ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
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
                  createVNode("h2", { class: "text-xl font-semibold leading-tight text-gray-800" }, " Edit Todo "),
                  createVNode("p", { class: "text-sm text-gray-600 mt-1" }, " Update your todo item ")
                ]),
                createVNode("div", { class: "flex items-center space-x-3" }, [
                  createVNode(unref(Link), {
                    href: _ctx.route("todos.show", __props.todo.id),
                    class: "text-gray-600 hover:text-gray-900"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" View ")
                    ]),
                    _: 1
                  }, 8, ["href"]),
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
          var _a, _b, _c, _d;
          if (_push2) {
            _push2(`<div class="py-12"${_scopeId}><div class="max-w-2xl mx-auto sm:px-6 lg:px-8"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg"${_scopeId}><div class="${ssrRenderClass(["px-6 py-4 border-b border-gray-200", __props.todo.is_completed ? "bg-green-50" : "bg-blue-50"])}"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div class="flex items-center space-x-3"${_scopeId}>`);
            if (__props.todo.is_completed) {
              _push2(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-6 h-6 text-green-600" }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(unref(ClockIcon), { class: "w-6 h-6 text-blue-600" }, null, _parent2, _scopeId));
            }
            _push2(`<div${_scopeId}><p class="${ssrRenderClass(["text-sm font-medium", __props.todo.is_completed ? "text-green-800" : "text-blue-800"])}"${_scopeId}>${ssrInterpolate(__props.todo.is_completed ? "Completed" : "Pending")}</p><p class="${ssrRenderClass(["text-xs", __props.todo.is_completed ? "text-green-600" : "text-blue-600"])}"${_scopeId}>${ssrInterpolate(__props.todo.is_completed ? `Completed ${formatDisplayDate(__props.todo.completed_at)}` : "This todo is still pending")}</p></div></div><button class="${ssrRenderClass([
              "inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md",
              unref(form).is_completed ? "text-blue-700 bg-blue-100 hover:bg-blue-200" : "text-green-700 bg-green-100 hover:bg-green-200"
            ])}"${_scopeId}>${ssrInterpolate(unref(form).is_completed ? "Mark as Pending" : "Mark as Complete")}</button></div></div><form class="p-6 space-y-6"${_scopeId}><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              for: "title",
              value: "Title",
              required: ""
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              id: "title",
              modelValue: unref(form).title,
              "onUpdate:modelValue": ($event) => unref(form).title = $event,
              type: "text",
              class: "mt-1 block w-full",
              placeholder: "Enter todo title...",
              autocomplete: "off",
              autofocus: "",
              required: ""
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.title
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              for: "description",
              value: "Description"
            }, null, _parent2, _scopeId));
            _push2(`<div class="mt-1"${_scopeId}><textarea id="description" rows="4" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500" placeholder="Describe your todo in detail..."${_scopeId}>${ssrInterpolate(unref(form).description)}</textarea><div class="mt-1 flex justify-end"${_scopeId}><span class="${ssrRenderClass(["text-xs", descriptionCharCount.value > 1e3 ? "text-red-500" : "text-gray-500"])}"${_scopeId}>${ssrInterpolate(descriptionCharCount.value)}/1000 characters </span></div></div>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.description
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="grid grid-cols-1 md:grid-cols-2 gap-6"${_scopeId}><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              for: "category_id",
              value: "Category"
            }, null, _parent2, _scopeId));
            _push2(`<select id="category_id" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).category_id) ? ssrLooseContain(unref(form).category_id, "") : ssrLooseEqual(unref(form).category_id, "")) ? " selected" : ""}${_scopeId}>No category</option><!--[-->`);
            ssrRenderList(__props.categories, (category) => {
              _push2(`<option${ssrRenderAttr("value", category.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).category_id) ? ssrLooseContain(unref(form).category_id, category.id) : ssrLooseEqual(unref(form).category_id, category.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(category.name)}</option>`);
            });
            _push2(`<!--]--></select>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.category_id
            }, null, _parent2, _scopeId));
            _push2(`<p class="mt-1 text-xs text-gray-500"${_scopeId}> Current: ${ssrInterpolate(((_a = __props.todo.category) == null ? void 0 : _a.name) || "No category")}</p></div><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              for: "priority",
              value: "Priority",
              required: ""
            }, null, _parent2, _scopeId));
            _push2(`<select id="priority" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500" required${_scopeId}><!--[-->`);
            ssrRenderList(__props.priorities, (label, value) => {
              _push2(`<option${ssrRenderAttr("value", value)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).priority) ? ssrLooseContain(unref(form).priority, value) : ssrLooseEqual(unref(form).priority, value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(label)}</option>`);
            });
            _push2(`<!--]--></select><div class="mt-2"${_scopeId}><span class="${ssrRenderClass(["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", getPriorityColor(unref(form).priority)])}"${_scopeId}>${ssrInterpolate(__props.priorities[unref(form).priority])} Priority </span></div>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.priority
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              for: "due_date",
              value: "Due Date"
            }, null, _parent2, _scopeId));
            _push2(`<div class="mt-1 relative"${_scopeId}><input id="due_date"${ssrRenderAttr("value", unref(form).due_date)} type="datetime-local" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(CalendarIcon), { class: "absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" }, null, _parent2, _scopeId));
            _push2(`</div><div class="mt-1 flex justify-between text-xs text-gray-500"${_scopeId}><span${_scopeId}>Leave empty if there&#39;s no specific deadline</span>`);
            if (__props.todo.due_date) {
              _push2(`<span${_scopeId}> Original: ${ssrInterpolate(formatDisplayDate(__props.todo.due_date))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.due_date
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, { value: "Status" }, null, _parent2, _scopeId));
            _push2(`<div class="mt-2"${_scopeId}><label class="flex items-center"${_scopeId}><input${ssrIncludeBooleanAttr(Array.isArray(unref(form).is_completed) ? ssrLooseContain(unref(form).is_completed, null) : unref(form).is_completed) ? " checked" : ""} type="checkbox" class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"${_scopeId}><span class="ml-2 text-sm text-gray-700"${_scopeId}> Mark as completed </span></label></div>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.is_completed
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              for: "tags",
              value: "Tags"
            }, null, _parent2, _scopeId));
            _push2(`<div class="mt-1"${_scopeId}><div class="flex items-center space-x-2 mb-3"${_scopeId}><div class="relative flex-1"${_scopeId}><input${ssrRenderAttr("value", newTag.value)} type="text" placeholder="Add tags (press Enter or comma to add)" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 pl-8"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(TagIcon), { class: "absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" }, null, _parent2, _scopeId));
            _push2(`</div><button type="button" class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(PlusIcon), { class: "w-4 h-4" }, null, _parent2, _scopeId));
            _push2(`</button></div>`);
            if (unref(form).tags.length > 0) {
              _push2(`<div class="flex flex-wrap gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(unref(form).tags, (tag, index) => {
                _push2(`<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"${_scopeId}>${ssrInterpolate(tag)} <button type="button" class="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full text-primary-600 hover:bg-primary-200 hover:text-primary-800 focus:outline-none"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(XMarkIcon), { class: "w-3 h-3" }, null, _parent2, _scopeId));
                _push2(`</button></span>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<p class="mt-2 text-xs text-gray-500"${_scopeId}> Original tags: ${ssrInterpolate(__props.todo.tags && __props.todo.tags.length > 0 ? __props.todo.tags.join(", ") : "None")}</p></div>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              class: "mt-2",
              message: unref(form).errors.tags
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            if (unref(form).title) {
              _push2(`<div class="border border-gray-200 rounded-lg p-4 bg-gray-50"${_scopeId}><h4 class="text-sm font-medium text-gray-900 mb-2"${_scopeId}>Preview</h4><div class="bg-white border border-gray-200 rounded-lg p-4"${_scopeId}><div class="flex items-start space-x-3"${_scopeId}>`);
              if (unref(form).is_completed) {
                _push2(ssrRenderComponent(unref(CheckCircleIcon), { class: "w-5 h-5 text-green-600 mt-0.5" }, null, _parent2, _scopeId));
              } else {
                _push2(`<div class="w-5 h-5 border-2 border-gray-300 rounded-full mt-0.5"${_scopeId}></div>`);
              }
              _push2(`<div class="flex-1"${_scopeId}><h3 class="${ssrRenderClass(["text-sm font-medium", unref(form).is_completed ? "line-through text-gray-500" : "text-gray-900"])}"${_scopeId}>${ssrInterpolate(unref(form).title)}</h3>`);
              if (unref(form).description) {
                _push2(`<p class="${ssrRenderClass(["text-sm mt-1", unref(form).is_completed ? "line-through text-gray-400" : "text-gray-600"])}"${_scopeId}>${ssrInterpolate(unref(form).description)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="flex items-center space-x-3 mt-2"${_scopeId}><span class="${ssrRenderClass(["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(unref(form).priority)])}"${_scopeId}>${ssrInterpolate(__props.priorities[unref(form).priority])}</span>`);
              if (unref(form).category_id) {
                _push2(`<span class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate((_b = __props.categories.find((c) => c.id == unref(form).category_id)) == null ? void 0 : _b.name)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(form).due_date) {
                _push2(`<span class="text-xs text-gray-500"${_scopeId}>`);
                _push2(ssrRenderComponent(unref(CalendarIcon), { class: "w-3 h-3 inline mr-1" }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(new Date(unref(form).due_date).toLocaleDateString())}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (unref(form).tags.length > 0) {
                _push2(`<div class="flex flex-wrap gap-1 mt-2"${_scopeId}><!--[-->`);
                ssrRenderList(unref(form).tags, (tag) => {
                  _push2(`<span class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"${_scopeId}>${ssrInterpolate(tag)}</span>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("todos.index"),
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
                  _push3(`${ssrInterpolate(isSubmitting.value ? "Updating..." : "Update Todo")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(isSubmitting.value ? "Updating..." : "Update Todo"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-12" }, [
                createVNode("div", { class: "max-w-2xl mx-auto sm:px-6 lg:px-8" }, [
                  createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg" }, [
                    createVNode("div", {
                      class: ["px-6 py-4 border-b border-gray-200", __props.todo.is_completed ? "bg-green-50" : "bg-blue-50"]
                    }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", { class: "flex items-center space-x-3" }, [
                          __props.todo.is_completed ? (openBlock(), createBlock(unref(CheckCircleIcon), {
                            key: 0,
                            class: "w-6 h-6 text-green-600"
                          })) : (openBlock(), createBlock(unref(ClockIcon), {
                            key: 1,
                            class: "w-6 h-6 text-blue-600"
                          })),
                          createVNode("div", null, [
                            createVNode("p", {
                              class: ["text-sm font-medium", __props.todo.is_completed ? "text-green-800" : "text-blue-800"]
                            }, toDisplayString(__props.todo.is_completed ? "Completed" : "Pending"), 3),
                            createVNode("p", {
                              class: ["text-xs", __props.todo.is_completed ? "text-green-600" : "text-blue-600"]
                            }, toDisplayString(__props.todo.is_completed ? `Completed ${formatDisplayDate(__props.todo.completed_at)}` : "This todo is still pending"), 3)
                          ])
                        ]),
                        createVNode("button", {
                          onClick: toggleCompletion,
                          class: [
                            "inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md",
                            unref(form).is_completed ? "text-blue-700 bg-blue-100 hover:bg-blue-200" : "text-green-700 bg-green-100 hover:bg-green-200"
                          ]
                        }, toDisplayString(unref(form).is_completed ? "Mark as Pending" : "Mark as Complete"), 3)
                      ])
                    ], 2),
                    createVNode("form", {
                      onSubmit: withModifiers(submit, ["prevent"]),
                      class: "p-6 space-y-6"
                    }, [
                      createVNode("div", null, [
                        createVNode(_sfc_main$2, {
                          for: "title",
                          value: "Title",
                          required: ""
                        }),
                        createVNode(_sfc_main$3, {
                          id: "title",
                          modelValue: unref(form).title,
                          "onUpdate:modelValue": ($event) => unref(form).title = $event,
                          type: "text",
                          class: "mt-1 block w-full",
                          placeholder: "Enter todo title...",
                          autocomplete: "off",
                          autofocus: "",
                          required: ""
                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode(_sfc_main$4, {
                          class: "mt-2",
                          message: unref(form).errors.title
                        }, null, 8, ["message"])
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
                            rows: "4",
                            class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500",
                            placeholder: "Describe your todo in detail..."
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, unref(form).description]
                          ]),
                          createVNode("div", { class: "mt-1 flex justify-end" }, [
                            createVNode("span", {
                              class: ["text-xs", descriptionCharCount.value > 1e3 ? "text-red-500" : "text-gray-500"]
                            }, toDisplayString(descriptionCharCount.value) + "/1000 characters ", 3)
                          ])
                        ]),
                        createVNode(_sfc_main$4, {
                          class: "mt-2",
                          message: unref(form).errors.description
                        }, null, 8, ["message"])
                      ]),
                      createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6" }, [
                        createVNode("div", null, [
                          createVNode(_sfc_main$2, {
                            for: "category_id",
                            value: "Category"
                          }),
                          withDirectives(createVNode("select", {
                            id: "category_id",
                            "onUpdate:modelValue": ($event) => unref(form).category_id = $event,
                            class: "mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                          }, [
                            createVNode("option", { value: "" }, "No category"),
                            (openBlock(true), createBlock(Fragment, null, renderList(__props.categories, (category) => {
                              return openBlock(), createBlock("option", {
                                key: category.id,
                                value: category.id
                              }, toDisplayString(category.name), 9, ["value"]);
                            }), 128))
                          ], 8, ["onUpdate:modelValue"]), [
                            [vModelSelect, unref(form).category_id]
                          ]),
                          createVNode(_sfc_main$4, {
                            class: "mt-2",
                            message: unref(form).errors.category_id
                          }, null, 8, ["message"]),
                          createVNode("p", { class: "mt-1 text-xs text-gray-500" }, " Current: " + toDisplayString(((_c = __props.todo.category) == null ? void 0 : _c.name) || "No category"), 1)
                        ]),
                        createVNode("div", null, [
                          createVNode(_sfc_main$2, {
                            for: "priority",
                            value: "Priority",
                            required: ""
                          }),
                          withDirectives(createVNode("select", {
                            id: "priority",
                            "onUpdate:modelValue": ($event) => unref(form).priority = $event,
                            class: "mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500",
                            required: ""
                          }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(__props.priorities, (label, value) => {
                              return openBlock(), createBlock("option", {
                                key: value,
                                value
                              }, toDisplayString(label), 9, ["value"]);
                            }), 128))
                          ], 8, ["onUpdate:modelValue"]), [
                            [vModelSelect, unref(form).priority]
                          ]),
                          createVNode("div", { class: "mt-2" }, [
                            createVNode("span", {
                              class: ["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", getPriorityColor(unref(form).priority)]
                            }, toDisplayString(__props.priorities[unref(form).priority]) + " Priority ", 3)
                          ]),
                          createVNode(_sfc_main$4, {
                            class: "mt-2",
                            message: unref(form).errors.priority
                          }, null, 8, ["message"])
                        ])
                      ]),
                      createVNode("div", null, [
                        createVNode(_sfc_main$2, {
                          for: "due_date",
                          value: "Due Date"
                        }),
                        createVNode("div", { class: "mt-1 relative" }, [
                          withDirectives(createVNode("input", {
                            id: "due_date",
                            "onUpdate:modelValue": ($event) => unref(form).due_date = $event,
                            type: "datetime-local",
                            class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, unref(form).due_date]
                          ]),
                          createVNode(unref(CalendarIcon), { class: "absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" })
                        ]),
                        createVNode("div", { class: "mt-1 flex justify-between text-xs text-gray-500" }, [
                          createVNode("span", null, "Leave empty if there's no specific deadline"),
                          __props.todo.due_date ? (openBlock(), createBlock("span", { key: 0 }, " Original: " + toDisplayString(formatDisplayDate(__props.todo.due_date)), 1)) : createCommentVNode("", true)
                        ]),
                        createVNode(_sfc_main$4, {
                          class: "mt-2",
                          message: unref(form).errors.due_date
                        }, null, 8, ["message"])
                      ]),
                      createVNode("div", null, [
                        createVNode(_sfc_main$2, { value: "Status" }),
                        createVNode("div", { class: "mt-2" }, [
                          createVNode("label", { class: "flex items-center" }, [
                            withDirectives(createVNode("input", {
                              "onUpdate:modelValue": ($event) => unref(form).is_completed = $event,
                              type: "checkbox",
                              class: "h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                            }, null, 8, ["onUpdate:modelValue"]), [
                              [vModelCheckbox, unref(form).is_completed]
                            ]),
                            createVNode("span", { class: "ml-2 text-sm text-gray-700" }, " Mark as completed ")
                          ])
                        ]),
                        createVNode(_sfc_main$4, {
                          class: "mt-2",
                          message: unref(form).errors.is_completed
                        }, null, 8, ["message"])
                      ]),
                      createVNode("div", null, [
                        createVNode(_sfc_main$2, {
                          for: "tags",
                          value: "Tags"
                        }),
                        createVNode("div", { class: "mt-1" }, [
                          createVNode("div", { class: "flex items-center space-x-2 mb-3" }, [
                            createVNode("div", { class: "relative flex-1" }, [
                              withDirectives(createVNode("input", {
                                "onUpdate:modelValue": ($event) => newTag.value = $event,
                                onKeydown: handleTagKeyPress,
                                type: "text",
                                placeholder: "Add tags (press Enter or comma to add)",
                                class: "block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 pl-8"
                              }, null, 40, ["onUpdate:modelValue"]), [
                                [vModelText, newTag.value]
                              ]),
                              createVNode(unref(TagIcon), { class: "absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" })
                            ]),
                            createVNode("button", {
                              type: "button",
                              onClick: addTag,
                              class: "inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                            }, [
                              createVNode(unref(PlusIcon), { class: "w-4 h-4" })
                            ])
                          ]),
                          unref(form).tags.length > 0 ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "flex flex-wrap gap-2"
                          }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(unref(form).tags, (tag, index) => {
                              return openBlock(), createBlock("span", {
                                key: index,
                                class: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                              }, [
                                createTextVNode(toDisplayString(tag) + " ", 1),
                                createVNode("button", {
                                  type: "button",
                                  onClick: ($event) => removeTag(index),
                                  class: "ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full text-primary-600 hover:bg-primary-200 hover:text-primary-800 focus:outline-none"
                                }, [
                                  createVNode(unref(XMarkIcon), { class: "w-3 h-3" })
                                ], 8, ["onClick"])
                              ]);
                            }), 128))
                          ])) : createCommentVNode("", true),
                          createVNode("p", { class: "mt-2 text-xs text-gray-500" }, " Original tags: " + toDisplayString(__props.todo.tags && __props.todo.tags.length > 0 ? __props.todo.tags.join(", ") : "None"), 1)
                        ]),
                        createVNode(_sfc_main$4, {
                          class: "mt-2",
                          message: unref(form).errors.tags
                        }, null, 8, ["message"])
                      ]),
                      unref(form).title ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "border border-gray-200 rounded-lg p-4 bg-gray-50"
                      }, [
                        createVNode("h4", { class: "text-sm font-medium text-gray-900 mb-2" }, "Preview"),
                        createVNode("div", { class: "bg-white border border-gray-200 rounded-lg p-4" }, [
                          createVNode("div", { class: "flex items-start space-x-3" }, [
                            unref(form).is_completed ? (openBlock(), createBlock(unref(CheckCircleIcon), {
                              key: 0,
                              class: "w-5 h-5 text-green-600 mt-0.5"
                            })) : (openBlock(), createBlock("div", {
                              key: 1,
                              class: "w-5 h-5 border-2 border-gray-300 rounded-full mt-0.5"
                            })),
                            createVNode("div", { class: "flex-1" }, [
                              createVNode("h3", {
                                class: ["text-sm font-medium", unref(form).is_completed ? "line-through text-gray-500" : "text-gray-900"]
                              }, toDisplayString(unref(form).title), 3),
                              unref(form).description ? (openBlock(), createBlock("p", {
                                key: 0,
                                class: ["text-sm mt-1", unref(form).is_completed ? "line-through text-gray-400" : "text-gray-600"]
                              }, toDisplayString(unref(form).description), 3)) : createCommentVNode("", true),
                              createVNode("div", { class: "flex items-center space-x-3 mt-2" }, [
                                createVNode("span", {
                                  class: ["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPriorityColor(unref(form).priority)]
                                }, toDisplayString(__props.priorities[unref(form).priority]), 3),
                                unref(form).category_id ? (openBlock(), createBlock("span", {
                                  key: 0,
                                  class: "text-xs text-gray-500"
                                }, toDisplayString((_d = __props.categories.find((c) => c.id == unref(form).category_id)) == null ? void 0 : _d.name), 1)) : createCommentVNode("", true),
                                unref(form).due_date ? (openBlock(), createBlock("span", {
                                  key: 1,
                                  class: "text-xs text-gray-500"
                                }, [
                                  createVNode(unref(CalendarIcon), { class: "w-3 h-3 inline mr-1" }),
                                  createTextVNode(" " + toDisplayString(new Date(unref(form).due_date).toLocaleDateString()), 1)
                                ])) : createCommentVNode("", true)
                              ]),
                              unref(form).tags.length > 0 ? (openBlock(), createBlock("div", {
                                key: 1,
                                class: "flex flex-wrap gap-1 mt-2"
                              }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(unref(form).tags, (tag) => {
                                  return openBlock(), createBlock("span", {
                                    key: tag,
                                    class: "inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
                                  }, toDisplayString(tag), 1);
                                }), 128))
                              ])) : createCommentVNode("", true)
                            ])
                          ])
                        ])
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "flex items-center justify-end space-x-3 pt-6 border-t border-gray-200" }, [
                        createVNode(unref(Link), {
                          href: _ctx.route("todos.index"),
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
                            createTextVNode(toDisplayString(isSubmitting.value ? "Updating..." : "Update Todo"), 1)
                          ]),
                          _: 1
                        }, 8, ["class", "disabled"])
                      ])
                    ], 32)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Todos/Edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};

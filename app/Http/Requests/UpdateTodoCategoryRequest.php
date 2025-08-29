<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class UpdateTodoCategoryRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $category = $this->route('todoCategory');
        
        return Auth::check() && 
               Auth::user()->can('edit categories') &&
               $category && $category->user_id === Auth::id();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $category = $this->route('todoCategory');
        
        return [
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('todo_categories')->where(function ($query) {
                    return $query->where('user_id', Auth::id());
                })->ignore($category ? $category->id : null),
            ],
            'description' => 'nullable|string|max:500',
            'color' => [
                'required',
                'string',
                'regex:/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/',
            ],
        ];
    }

    /**
     * Get custom error messages for validation rules.
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Category name is required.',
            'name.max' => 'Category name cannot exceed 255 characters.',
            'name.unique' => 'A category with this name already exists.',
            'description.max' => 'Description cannot exceed 500 characters.',
            'color.required' => 'Category color is required.',
            'color.regex' => 'Color must be a valid hex color code (e.g., #FF0000).',
        ];
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        // Ensure color starts with #
        if ($this->color && !str_starts_with($this->color, '#')) {
            $this->merge([
                'color' => '#' . $this->color,
            ]);
        }
    }

    /**
     * Get validated data with normalized color.
     */
    public function validated($key = null, $default = null)
    {
        $validated = parent::validated($key, $default);
        
        if (is_null($key)) {
            // Normalize color to uppercase
            if (isset($validated['color'])) {
                $validated['color'] = strtoupper($validated['color']);
            }
        }
        
        return $validated;
    }

    /**
     * Configure the validator instance.
     */
    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            // Additional security: Prevent malicious color values
            if ($this->color) {
                $color = trim($this->color);
                if (strlen($color) > 7 || (strlen($color) === 4 && !str_starts_with($color, '#'))) {
                    $validator->errors()->add('color', 'Invalid color format.');
                }
            }

            // Ensure user owns the category being updated
            $category = $this->route('todoCategory');
            if ($category && $category->user_id !== Auth::id()) {
                $validator->errors()->add('authorization', 'You are not authorized to update this category.');
            }
        });
    }
}
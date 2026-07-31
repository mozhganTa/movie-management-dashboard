import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseInput from '../ui/BaseInput.vue'

describe('BaseInput', () => {
  it('renders its label and value', () => {
    const wrapper = mount(BaseInput, { props: { label: 'نام فیلم', modelValue: 'Inception' } })
    expect(wrapper.text()).toContain('نام فیلم')
    expect(wrapper.get('input').element.value).toBe('Inception')
  })
})

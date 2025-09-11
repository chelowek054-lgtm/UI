import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import UiButton from './UIButton.vue'

describe('UiButton', () => {
    it('renders with default props', () => {
        const wrapper = mount(UiButton, {
            slots: {
                default: 'Click me'
            }
        })

        expect(wrapper.text()).toBe('Click me')
        expect(wrapper.classes()).toContain('ui-button--primary')
        expect(wrapper.classes()).toContain('ui-button--md')
    })

    it('emits click event when clicked', async () => {
        const wrapper = mount(UiButton, {
            slots: {
                default: 'Click me'
            }
        })

        await wrapper.trigger('click')
        expect(wrapper.emitted()).toHaveProperty('click')
    })

    it('does not emit click when disabled', async () => {
        const wrapper = mount(UiButton, {
            props: {
                disabled: true
            },
            slots: {
                default: 'Click me'
            }
        })

        await wrapper.trigger('click')
        expect(wrapper.emitted()).not.toHaveProperty('click')
    })

    it('shows loader when loading', () => {
        const wrapper = mount(UiButton, {
            props: {
                loading: true
            }
        })

        expect(wrapper.find('.ui-button__loader').exists()).toBe(true)
    })
})
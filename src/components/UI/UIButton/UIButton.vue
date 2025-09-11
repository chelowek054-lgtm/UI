<template>
  <button
      :class="[
      'ui-button',
      `ui-button--${variant}`,
      `ui-button--${size}`,
      {
        'ui-button--disabled': disabled,
        'ui-button--loading': loading,
        'ui-button--block': block
      }
    ]"
      :type="nativeType"
      :disabled="disabled || loading"
      @click="handleClick"
  >
    <span v-if="loading" class="ui-button__loader">
      <slot name="loader">
        <span class="ui-button__loader-dots">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </slot>
    </span>

    <span v-else class="ui-button__content">
      <slot name="icon">
<!--        <ui-icon-->
<!--            v-if="icon"-->
<!--            :name="icon"-->
<!--            class="ui-button__icon"-->
<!--            :class="{ 'ui-button__icon&#45;&#45;left': iconPosition === 'left' }"-->
<!--        />-->
      </slot>

      <span class="ui-button__text">
        <slot>{{ label }}</slot>
      </span>

      <slot name="icon-right">
<!--        <ui-icon-->
<!--            v-if="iconRight"-->
<!--            :name="iconRight"-->
<!--            class="ui-button__icon"-->
<!--            :class="{ 'ui-button__icon&#45;&#45;right': iconPosition === 'right' }"-->
<!--        />-->
      </slot>
    </span>
  </button>
</template>

<script setup lang="ts">

export interface UIButtonProps {
  /** Текст кнопки */
  label?: string
  /** Вариант стиля */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  /** Размер кнопки */
  size?: 'sm' | 'md' | 'lg'
  /** Тип кнопки */
  nativeType?: 'button' | 'submit' | 'reset'
  /** Иконка слева */
  icon?: string
  /** Иконка справа */
  iconRight?: string
  /** Позиция иконки */
  iconPosition?: 'left' | 'right'
  /** Состояние загрузки */
  loading?: boolean
  /** Отключенное состояние */
  disabled?: boolean
  /** Кнопка на всю ширину */
  block?: boolean
}

const props = withDefaults(defineProps<UIButtonProps>(), {
  variant: 'primary',
  size: 'md',
  nativeType: 'button',
  iconPosition: 'left'
})

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<style scoped>
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 6px;
  font-family: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  text-decoration: none;
  white-space: nowrap;
  user-select: none;
}

/* Размеры */
.ui-button--sm {
  padding: 6px 12px;
  font-size: 12px;
  min-height: 28px;
}

.ui-button--md {
  padding: 8px 16px;
  font-size: 14px;
  min-height: 36px;
}

.ui-button--lg {
  padding: 12px 24px;
  font-size: 16px;
  min-height: 44px;
}

/* Состояния */
.ui-button--disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.ui-button--block {
  width: 100%;
}

/* Loader */
.ui-button__loader {
  display: flex;
  align-items: center;
  justify-content: center;
}

.ui-button__loader-dots {
  display: inline-flex;
  gap: 4px;
}

.ui-button__loader-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: currentColor;
  animation: ui-button-bounce 1.4s ease-in-out infinite both;
}

.ui-button__loader-dots span:nth-child(1) { animation-delay: -0.32s; }
.ui-button__loader-dots span:nth-child(2) { animation-delay: -0.16s; }

@keyframes ui-button-bounce {
  0%, 80%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

/* Иконки */
.ui-button__icon {
  font-size: 1.2em;
}

.ui-button__icon--left {
  order: -1;
}

.ui-button__icon--right {
  order: 1;
}

.ui-button__content {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
<script setup lang="ts">
import { ref } from 'vue'
import { useFloating, offset, flip, shift } from '@floating-ui/vue'
import { onClickOutside } from '@vueuse/core'
import type { User } from '@/types/user'
import Button from './Button.vue'

export interface UserPopupProps {
  user: User
}

const props = defineProps<UserPopupProps>()
const emits = defineEmits(['logout'])

const isOpen = ref(false)

const buttonRef = ref<HTMLElement | null>(null)
const popupRef = ref<HTMLElement | null>(null)

const { floatingStyles } = useFloating(buttonRef, popupRef, {
  placement: 'bottom-end',
  middleware: [offset(6), flip(), shift()],
})

onClickOutside(
  popupRef,
  () => {
    if (isOpen.value) isOpen.value = false
  },
  { ignore: [buttonRef] },
)
</script>

<template>
  <div class="UserPopup">
    <Button
      ref="buttonRef"
      :text="user!.username"
      @click="isOpen = !isOpen"
    />

    <Teleport to="body">
      <div
        v-if="isOpen"
        ref="popupRef"
        :style="floatingStyles"
        class="UserPopup__Popup"
      >
        <div class="UserPopup__Header">User Profile</div>

        <dl class="UserPopup__List">
          <div class="UserPopup__Row">
            <dt class="UserPopup__Key">Name:</dt>
            <dd class="UserPopup__Value">{{ user!.name }}</dd>
          </div>

          <div class="UserPopup__Row">
            <dt class="UserPopup__Key">Email:</dt>
            <dd class="UserPopup__Value">
              <a :href="`mailto:${user!.email}`">{{ user!.email }}</a>
            </dd>
          </div>

          <div class="UserPopup__Row">
            <dt class="UserPopup__Key">Phone:</dt>
            <dd class="UserPopup__Value">{{ user!.phone }}</dd>
          </div>

          <div class="UserPopup__Row">
            <dt class="UserPopup__Key">Website:</dt>
            <dd class="UserPopup__Value">
              <a
                :href="`https://${user!.website}`"
                target="_blank"
                >{{ user!.website }}</a
              >
            </dd>
          </div>

          <div class="UserPopup__Row">
            <dt class="UserPopup__Key">Address:</dt>
            <dd class="UserPopup__Value">
              {{ user!.address.city }}, {{ user!.address.street }}, {{ user!.address.suite }}
            </dd>
          </div>

          <div class="UserPopup__Row">
            <dt class="UserPopup__Key">Company:</dt>
            <dd class="UserPopup__Value">{{ user!.company.name }}</dd>
          </div>
        </dl>

        <Button
          theme="destructive"
          text="Logout"
          @click="emits('logout')"
        />
      </div>
    </Teleport>
  </div>
</template>

<style lang="scss" scoped>
.UserPopup {
  &__Popup {
    background-color: var(--color-text-on-accent);
    border-radius: var(--radius-md);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    padding: 10px;
    z-index: 9999;
  }

  &__Header {
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-bold);
    margin-bottom: 12px;
    border-bottom: 1px solid var(--color-bg-muted);
    padding-bottom: 8px;
  }

  &__List {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--color-bg-muted);
  }

  &__Row {
    display: flex;
    font-size: var(--font-size-sm);
  }

  &__Key {
    font-weight: var(--font-weight-bold);
    width: 90px;
    flex-shrink: 0;
    color: var(--color-text-muted);
  }

  &__Value {
    margin: 0;
    word-break: break-word;

    a {
      color: var(--color-brand-accent);
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }
  }
}
</style>

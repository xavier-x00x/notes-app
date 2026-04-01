<template>
  <Card class="group relative overflow-hidden p-5 hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-200/60 dark:border-slate-800/60 hover:border-primary/30 dark:hover:border-primary/30 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm sm:rounded-2xl" :class="{ 'ring-2 ring-primary/50 shadow-md': isPinned }">
    <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    <div class="flex flex-col h-full gap-4">
      <div class="flex items-start justify-between gap-3">
        <h3 class="font-bold text-lg text-slate-800 dark:text-slate-100 line-clamp-2 leading-tight group-hover:text-primary transition-colors flex-1">{{ note.title || 'Untitled Note' }}</h3>
        
        <div class="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity -mr-2">
          <Button
            variant="ghost"
            size="icon"
            class="h-8 w-8 rounded-full hover:bg-yellow-50 dark:hover:bg-yellow-900/20 hover:text-yellow-600 dark:hover:text-yellow-500 transition-colors"
            @click.stop="togglePinNote"
          >
            <PinIcon v-if="!isPinned" class="h-4 w-4" />
            <PinIcon v-else class="h-4 w-4 text-yellow-500 fill-yellow-500" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            class="h-8 w-8 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-colors pointer-events-auto"
            @click.stop="$emit('edit', note)"
          >
            <PencilIcon class="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            class="h-8 w-8 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-600 transition-colors pointer-events-auto"
            @click.stop="$emit('delete', note)"
          >
            <TrashIcon class="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <p class="text-slate-600 dark:text-slate-400 text-sm line-clamp-4 leading-relaxed flex-1">
        {{ note.content || 'No content...' }}
      </p>
      
      <div class="flex items-end justify-between mt-auto pt-2 border-t border-slate-100 dark:border-slate-800">
        <div class="flex items-center gap-2 flex-wrap flex-1">
          <Badge 
            v-for="tag in note.tags.slice(0, 3)" 
            :key="tag" 
            variant="secondary"
            class="bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border-none px-2 py-0.5 rounded-md"
          >
            {{ tag }}
          </Badge>
          <Badge 
            v-if="note.tags.length > 3" 
            variant="outline"
            class="border-slate-200 dark:border-slate-700 text-slate-500 text-[10px] px-1.5 rounded-md"
          >
            +{{ note.tags.length - 3 }}
          </Badge>
        </div>
        <div class="text-[10px] font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap ml-2">
          {{ formatDate(note.updatedAt) }}
        </div>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
import { Pin, Pencil, Trash } from 'lucide-vue-next'
import type { Note } from '~/composables/useNotes'

interface Props {
  note: Note
}

const props = defineProps<Props>()

const emit = defineEmits<{
  edit: [note: Note]
  delete: [note: Note]
}>()

const isPinned = computed(() => props.note.isPinned)

const { togglePin } = useNotes()

const togglePinNote = async () => {
  if (props.note.id) {
    await togglePin(props.note.id, props.note.isPinned)
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric'
  }).format(date)
}

const PinIcon = Pin
const PencilIcon = Pencil
const TrashIcon = Trash
const Badge = defineComponent({
  name: 'Badge',
  inheritAttrs: false,
  props: {
    variant: {
      type: String as PropType<'default' | 'secondary' | 'outline' | 'destructive'>,
      default: 'default'
    }
  },
  setup(props, { slots, attrs }) {
    const variants = {
      default: 'bg-primary text-primary-foreground',
      secondary: 'bg-secondary text-secondary-foreground',
      outline: 'border border-input bg-background',
      destructive: 'bg-destructive text-destructive-foreground'
    }
    
    return () => h('div', {
      class: `inline-flex items-center px-2.5 py-0.5 text-xs font-semibold transition-colors ${variants[props.variant]}`,
      ...attrs
    }, slots.default?.())
  }
})
</script>

import { get } from "svelte/store"
import { activeStage, outputs, stageShows } from "../stores"

// stage outputs (HDMI etc.) with "follow FreeShow" enabled show the active stage layout
export function followActiveStageInOutputs(stageId: string | null = get(activeStage).id) {
    if (!stageId) return
    const layout = get(stageShows)[stageId]
    if (!layout || layout.disabled) return

    const needsUpdate = Object.values(get(outputs)).some((a) => a.stageOutput && a.followActiveStage && a.stageOutput !== stageId)
    if (!needsUpdate) return

    outputs.update((a) => {
        Object.values(a).forEach((out) => {
            if (out.stageOutput && out.followActiveStage) out.stageOutput = stageId
        })
        return a
    })
}

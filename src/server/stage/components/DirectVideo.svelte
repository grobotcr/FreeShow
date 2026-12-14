<script lang="ts">
    // Lightweight "current output": plays the same video file as the output, synced to its time (no output capture)
    export let state: { path: string; currentTime: number; paused: boolean; loop?: boolean; receivedAt: number; mediaStyle?: any }

    let video: HTMLVideoElement | null = null

    $: src = state?.path ? `/stagevideo?path=${encodeURIComponent(state.path)}` : ""
    $: mediaStyle = state?.mediaStyle || {}
    $: style = `object-fit: ${mediaStyle.fit || "contain"};filter: ${mediaStyle.filter || ""};transform: scale(${mediaStyle.flipped ? "-1" : "1"}, ${mediaStyle.flippedY ? "-1" : "1"});`

    $: if (video && state) sync()

    function sync() {
        if (!video || !state || video.readyState < 1) return

        let target = state.paused ? state.currentTime : state.currentTime + (Date.now() - state.receivedAt) / 1000
        if (video.duration > 0 && state.loop) target = target % video.duration
        if (Math.abs(video.currentTime - target) > 0.4) video.currentTime = target

        if (state.paused && !video.paused) video.pause()
        else if (!state.paused && video.paused) video.play().catch(() => {})
    }
</script>

{#key src}
    {#if src}
        <!-- svelte-ignore a11y-media-has-caption -->
        <video bind:this={video} {src} {style} muted playsinline preload="auto" loop={!!state.loop} on:loadedmetadata={sync} on:canplay={sync}></video>
    {/if}
{/key}

<style>
    video {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
</style>

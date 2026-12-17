import './app.js'
import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { SplineSceneBasic } from '@/components/ui/demo'
import { SplineScene } from '@/components/ui/splite'
import type { Application } from '@splinetool/runtime'

class SceneBoundary extends Component<{children: ReactNode; onFail: () => void}, {failed: boolean}> {
  state = {failed: false}
  static getDerivedStateFromError() { return {failed: true} }
  componentDidCatch() { this.props.onFail() }
  render() { return this.state.failed ? null : this.props.children }
}

function KeynoteScene() {
  const host = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [app, setApp] = useState<Application | null>(null)
  const [paused, setPaused] = useState(document.body.classList.contains('paused'))
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const node = host.current!
    const start = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); start.disconnect() }
    }, {rootMargin: '400px 0px'})
    const view = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    const sync = (event: Event) => setPaused((event as CustomEvent<boolean>).detail)
    start.observe(node)
    view.observe(node)
    window.addEventListener('tes-motion', sync)
    return () => {
      start.disconnect()
      view.disconnect()
      window.removeEventListener('tes-motion', sync)
    }
  }, [])

  const mount = near && !failed && (!paused || !!app)
  useEffect(() => {
    if (!mount || app) return
    const limit = window.setTimeout(() => setFailed(true), 25000)
    return () => clearTimeout(limit)
  }, [mount, app])
  useEffect(() => {
    if (!app || failed) return
    if (visible && !paused) app.play()
    else app.stop()
  }, [visible, paused, app, failed])

  const state = failed ? 'unavailable' : app ? 'ready' : mount ? 'loading' : 'static'
  return <div ref={host} className="keynote-stage" data-state={state}>
    {state !== 'ready' && <img src="/robot.webp" className="poster" alt="Silver robot" loading="lazy" />}
    {mount && <SceneBoundary onFail={() => setFailed(true)}>
      <div className="live" role="img" aria-label="Interactive robot that follows the pointer">
        <SplineScene scene="/scene.splinecode" className="w-full h-full" onLoad={setApp} />
      </div>
    </SceneBoundary>}
    {!failed && (app || paused) &&
      <button type="button" className="toggle" onClick={() => setPaused(!paused)}>
        {paused ? 'Play 3D' : 'Pause 3D'}
      </button>}
  </div>
}

function Keynote() {
  return <SplineSceneBasic visual={<KeynoteScene />}>
    <div className="keynote-copy">
      <p className="label"><span className="signal" aria-hidden="true"><i/><i/><i/></span> Opening keynote · 4:30 PM IST</p>
      <h2 className="bg-clip-text text-transparent bg-linear-to-b from-neutral-50 to-neutral-400">The Next Decade of Computing</h2>
      <p>The Enigma Society will announce the keynote speaker, coding chair, quiz host and round table panelist here.</p>
      <a href="#schedule">View schedule <svg aria-hidden="true"><use href="#down"/></svg></a>
    </div>
  </SplineSceneBasic>
}
createRoot(document.getElementById('speakers')!).render(<Keynote />)

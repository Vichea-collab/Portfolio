import { Component } from 'react'

// Keeps the page usable when WebGL is unavailable: the hero falls back to its CSS glow.
class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default SceneBoundary

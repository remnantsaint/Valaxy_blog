// setup/main.ts
import { defineAppSetup } from 'valaxy'
import { install as installGtag } from './gtag'

export default defineAppSetup((ctx) => {
  if (ctx.isClient) {
    // Set before MetingJS loads so both global and inline players use this API.
    // The built-in api.i-meto.com endpoint is unreliable.
    window.meting_api = 'https://api.injahow.cn/meting/?server=:server&type=:type&id=:id&r=:r'
  }

  installGtag(ctx)
})

declare global {
  interface Window {
    meting_api?: string
  }
}

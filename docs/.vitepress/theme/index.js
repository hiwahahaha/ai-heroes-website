import DefaultTheme from 'vitepress/theme'
import './style.css'
import './landing.css'

import LandingHero from './components/LandingHero.vue'
import AnchorNav from './components/AnchorNav.vue'
import ThinkPain from './components/ThinkPain.vue'
import ThinkMethod from './components/ThinkMethod.vue'
import PriceBlock from './components/PriceBlock.vue'
import SectionHeroes from './components/SectionHeroes.vue'
import SectionTech from './components/SectionTech.vue'
import FaqList from './components/FaqList.vue'
import MobileCtaBar from './components/MobileCtaBar.vue'
import ShowcaseList from './components/ShowcaseList.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('LandingHero', LandingHero)
    app.component('AnchorNav', AnchorNav)
    app.component('ThinkPain', ThinkPain)
    app.component('ThinkMethod', ThinkMethod)
    app.component('PriceBlock', PriceBlock)
    app.component('SectionHeroes', SectionHeroes)
    app.component('SectionTech', SectionTech)
    app.component('FaqList', FaqList)
    app.component('MobileCtaBar', MobileCtaBar)
    app.component('ShowcaseList', ShowcaseList)
  }
}

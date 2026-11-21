import type { AssetPackage, PortfolioItem, Service } from '../types/content'
import packageData from './packages.json'
import portfolioData from './portfolio.json'
import servicesData from './services.json'

export const services = servicesData as Service[]
export const portfolioItems = portfolioData as PortfolioItem[]
export const assetPackages = packageData as AssetPackage[]

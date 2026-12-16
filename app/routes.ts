import { type RouteConfig, index, route } from '@react-router/dev/routes'

export default [
  index('routes/home.tsx'),
  route('services/:serviceName', 'routes/service.tsx'),
  route('promo', 'routes/promo.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig

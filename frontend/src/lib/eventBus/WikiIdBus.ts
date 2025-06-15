import { EventBus } from './EventBus'

export const WikiIdBus = new EventBus<number | null> (null)

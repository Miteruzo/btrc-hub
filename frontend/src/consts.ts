export const CATEGORIES = ['general',
                           'character',
                           'deerjikist',
                           'meme',
                           'material',
                           'nico',
                           'meta'] as const

export const USER_ROLES = ['admin', 'member', 'guest'] as const

export const enum ViewFlagBehavior { OnShowedDetail = 1,
				     OnClickedLink  = 2,
				     NotAuto        = 3 }

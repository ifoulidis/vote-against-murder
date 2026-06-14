export type ErrorMessage = { message: string; details: string }
export type ModalShow = Record<'show', boolean>

export const failedStatuses = ['FAIL', 'INFERRED_FAIL'] as const
export type FailedStatus = (typeof failedStatuses)[number]

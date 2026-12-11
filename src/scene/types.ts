export type SeatStatus = 'available' | 'selected' | 'reserved'

export type Seat = Readonly<{
  id: string
  row: number
  number: number
  status: SeatStatus
}>

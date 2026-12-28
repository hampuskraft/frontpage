export type ServiceKey = "vm" | "mailcow" | "idp"
export type Login = "ssh" | "password"
export type DistroId = "debian13" | "custom"
export type Field =
  | "email"
  | "name"
  | "phone"
  | "address"
  | "postalCode"
  | "city"
  | "country"
  | "username"
  | "distro"
  | "distroCustom"
  | "sshKey"

export type JoinValues = {
  email: string
  name: string
  phonePrefix: string
  phone: string
  address: string
  postalCode: string
  city: string
  country: string | null
  vm: boolean
  username: string
  login: Login
  sshKey: string
  distro: string
  distroCustom: string
  mailcow: boolean
  idp: boolean
}

export type JoinErrors = Partial<Record<Field, string>>

export type ServiceOption = {
  key: ServiceKey
  title: string
  help: string
}

export type ReviewRow = {
  label: string
  value: string
  cols: number
}

export type ReviewGroup = {
  title: string
  rows: ReviewRow[]
}

export type PhoneAvatar = {
  alt: string
  icon: string
  class: string
  ui: {
    root: string
    icon: string
  }
}

export type PhoneCountry = {
  code: string
  prefix: string
  name: string
  avatar?: PhoneAvatar
}

export type PhoneItem = {
  label: string
  description: string
  avatar?: PhoneAvatar
  onSelect: () => void
}

export type DistroOption = {
  value: string
  label: string
}

export type LoginOption = {
  label: string
  value: Login
  type: "button"
}

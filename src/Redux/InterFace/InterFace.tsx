export interface label {
    name: string
     value : number
     unit: string
}

export interface machine{
    _id: string
    id: number
    title: string
    value: string
    label: label[];
    "Last Shift" : string
}
export interface MachineLoss{
    machine: string
    value: number
}

export interface Productionloss {
    _id: string
    id: number
    title: string
    value: number
    unit: string
    lastShift: number
    machineLoss: MachineLoss[]
}


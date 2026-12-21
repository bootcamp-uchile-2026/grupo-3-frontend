import ferretPhoto from '../assets/Home/pet-ferret.png'

export type MascotaMock = {
  id: string
  name: string
  species: string
  sex: 'Hembra' | 'Macho'
  age: string
  photo: string
}

export const mascotasMock: MascotaMock[] = [
  {
    id: 'lupita',
    name: 'Lupita',
    species: 'Hurón',
    sex: 'Hembra',
    age: '2 años',
    photo: ferretPhoto,
  },
  {
    id: 'tommy',
    name: 'Tommy',
    species: 'Hurón',
    sex: 'Macho',
    age: '4 años',
    photo: ferretPhoto,
  },
]

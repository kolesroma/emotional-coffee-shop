export interface JwtUserDto {
    jwt: string
}

export interface ErrorDto {
    message: string
}

export interface MenuItemDto {
    id: number,
    name: string,
    description: string,
    price: string,
    imagePathUrl: string
}

export interface ListResponseDto<T> {
    data: T[]
}

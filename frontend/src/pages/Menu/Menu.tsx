import MenuItemCarousel from "../../components/MenuItemCarousel";
import {ErrorDto, ListResponseDto, MenuItemDto} from "../../utils/ResponseDtoUtils";
import {toast} from "react-toastify";
import {useEffect, useState} from "react";
import {COFFEE_ROBOT_JWT, useAuth} from "../../hooks/useAuth";

const Menu = () => {
    const user = useAuth();
    const [eatMenuItems, setEatMenuItems] = useState<MenuItemDto[]>([]);
    const [drinkMenuItems, setDrinkMenuItems] = useState<MenuItemDto[]>([]);
    const [dessertMenuItems, setDessertMenuItems] = useState<MenuItemDto[]>([]);

    useEffect(() => {
        fetch("http://localhost:8080/api/v1/menu-items?menuItemType=EAT", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem(COFFEE_ROBOT_JWT)}`
            },
        }).then(async response => {
            const json = await response.json();
            if (!response.ok) {
                const error = json as ErrorDto;
                throw new Error(error.message);
            }
            const data = await json as ListResponseDto<MenuItemDto>;
            setEatMenuItems(data.data)
        }).catch(error => toast.error(error.message));
    }, [])

    useEffect(() => {
        fetch("http://localhost:8080/api/v1/menu-items?menuItemType=DRINK", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem(COFFEE_ROBOT_JWT)}`
            },
        }).then(async response => {
            const json = await response.json();
            if (!response.ok) {
                const error = json as ErrorDto;
                throw new Error(error.message);
            }
            const data = await json as ListResponseDto<MenuItemDto>;
            setDrinkMenuItems(data.data)
        }).catch(error => toast.error(error.message));
    }, [])

    useEffect(() => {
        fetch("http://localhost:8080/api/v1/menu-items?menuItemType=DESSERT", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem(COFFEE_ROBOT_JWT)}`
            },
        }).then(async response => {
            const json = await response.json();
            if (!response.ok) {
                const error = json as ErrorDto;
                throw new Error(error.message);
            }
            const data = await json as ListResponseDto<MenuItemDto>;
            setDessertMenuItems(data.data)
        }).catch(error => toast.error(error.message));
    }, [])

    if (!user) {
        return <div>Please login</div>;
    }

    return <div className="d-flex flex-column justify-content-center align-items-center">
        <h3>To eat</h3>
        <div className="w-50">
            <MenuItemCarousel>{eatMenuItems}</MenuItemCarousel>
        </div>

        <h3>To drink</h3>
        <div className="w-50">
            <MenuItemCarousel>{drinkMenuItems}</MenuItemCarousel>
        </div>

        <h3>Desserts</h3>
        <div className="w-50">
            <MenuItemCarousel>{dessertMenuItems}</MenuItemCarousel>
        </div>
    </div>
}

export default Menu;

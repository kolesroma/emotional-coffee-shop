import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import {MenuItemDto} from "../utils/ResponseDtoUtils";

const responsive = {
    superLargeDesktop: {
        breakpoint: {max: 4000, min: 3000},
        items: 5,
    },
    desktop: {
        breakpoint: {max: 3000, min: 1024},
        items: 3,
    },
    tablet: {
        breakpoint: {max: 1024, min: 464},
        items: 2,
    },
    mobile: {
        breakpoint: {max: 464, min: 0},
        items: 1,
    },
};

export interface Props {
    children: MenuItemDto[]
}

const MenuItemCarousel = ({children}: Props) => {
    return <Carousel
        responsive={responsive}
        infinite={true}
    >
        {children.map((menuItem, index) => (
            <div key={index} className="card border-0 shadow-sm h-100">
                <img
                    src={`http://localhost:8080${menuItem.imagePathUrl}`}
                    alt={menuItem.name}
                    className="card-img-top"
                    style={{height: "200px", objectFit: "cover"}}
                />
                <div className="card-body text-center">
                    <h5 className="card-title">{menuItem.name}</h5>
                    <p className="card-text text-muted small">{menuItem.description}</p>
                    <p className="fw-bold">{menuItem.price}</p>
                    <div className="d-flex align-items-center justify-content-center gap-2">
                        <button className="btn btn-sm btn-outline-secondary">-</button>
                        <button className="btn btn-sm btn-outline-secondary">+</button>
                    </div>
                </div>
            </div>
        ))}
    </Carousel>
}

export default MenuItemCarousel;

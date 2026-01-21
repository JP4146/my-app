import { url } from "inspector";
import { title } from "process";

const data={
    HeaderMenus:[
        {
            name:"Today's Deals",
            href:'/search?tag=todays-deals'
        },
        {
            name:"New Arrivals",
            href:'/search?tag=new-arrivals'
        },
        {
            name:"Featured Products",
            href:'/search?tag=featured-products'
        },
        {
            name:"Best Sellers",
            href:'/search?tag=best-sellers'
        },
        {
            name:"Browsing History",
            href:'/#browsing-history'
        },
        {
            name:"Customer Service",
            href:"/pages/customer-service"
        },
        {
            name:"Abaout Us",
            href:"/pages/about-us"
        },
        {
            name:"Help",
            href:"/pages/help"
        },
    ],
    carousels:[
        {
            title:"Most Popular Shoes For Sale",
            buttonCaption:"Shop Now",
            image:"/images/banner3.jpg",
            url:"/search?category=Shoes",
            isPublished:true,

        },
        {
            title:"Best Sellers T-Shirts",
            buttonCaption:"Shop Now",
            image:"/images/banner1.jpg",
            url:"/search?category=T-Shirts",
            isPublished:true,
        },
        {
            title:"Best Deals on Wrist Watches",
            buttonCaption:"See More",
            image:"/images/banner2.jpg",
            url:"/search?category=Wrist+Watches",
            isPublished:true,
        },
    ],
}

export default data;

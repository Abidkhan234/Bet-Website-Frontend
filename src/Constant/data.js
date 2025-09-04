import basketballIcon from "../../public/HomPage/Live-Section/basketball-icon.png";
import baseballIcon from "../../public/HomPage/Live-Section/baseball-icon.png";
import controlarIcon from "../../public/HomPage/Live-Section/controlar-icon.png";
import cricketIcon from "../../public/HomPage/Live-Section/cricket-icon.png";
import footballIcon from "../../public/HomPage/Live-Section/football-icon.png";
import rugbyIcon from "../../public/HomPage/Live-Section/rugby-icon.png";
import tennisIcon from "../../public/HomPage/Live-Section/tennis-icon.png";

import barcaImage from "../../public/HomPage/Live-Section/barca.png";
import mcityImage from "../../public/HomPage/Live-Section/mcity.png";

import image1 from '../../public/HomPage/Games-Section/general-1.png'
import image2 from '../../public/HomPage/Games-Section/general-2.png'
import image3 from '../../public/HomPage/Games-Section/general-3.png'
import image4 from '../../public/HomPage/Games-Section/general-4.png'
import image5 from '../../public/HomPage/Games-Section/general-5.png'
import image6 from '../../public/HomPage/Games-Section/general-6.png'
import image7 from '../../public/HomPage/Games-Section/general-7.png'
import image8 from '../../public/HomPage/Games-Section/general-8.png'

import googleIcon from '../../public/Modal-images/google-icon.png'
import appleIcon from '../../public/Modal-images/apple-icon.png'
import facebookIcon from '../../public/Modal-images/fb-icon.png'

const items = [
    {
        text: "All",
    },
    {
        text: "Football",
        icon: footballIcon,
    },
    {
        text: "Basketball",
        icon: basketballIcon,
    },
    {
        text: "Cricket",
        icon: cricketIcon,
    },
    {
        text: "Baseball",
        icon: baseballIcon,
    },
    {
        text: "Tennis",
        icon: tennisIcon,
    },
    {
        text: "Gaming",
        icon: controlarIcon,
    },
    {
        text: "Rugby",
        icon: rugbyIcon,
    },
];

const sportsSlideData = [
    {
        title: "UEFA Champions League",
        liveTime: "Live 39'",
        team1: "Bar",
        team1Score: 2,
        team1Image: barcaImage,
        team2: "Mci",
        team2Image: mcityImage,
        team2Score: 3,
        stadiumName: "Camp Nou Stadium",
    },
    {
        title: "UEFA Champions League",
        liveTime: "Live 39'",
        team1: "Bar",
        team1Score: 2,
        team1Image: barcaImage,
        team2: "Mci",
        team2Image: mcityImage,
        team2Score: 3,
        stadiumName: "Camp Nou Stadium",
    },
    {
        title: "UEFA Champions League",
        liveTime: "Live 39'",
        team1: "Bar",
        team1Score: 2,
        team1Image: barcaImage,
        team2: "Mci",
        team2Image: mcityImage,
        team2Score: 3,
        stadiumName: "Camp Nou Stadium",
    },
    {
        title: "UEFA Champions League",
        liveTime: "Live 39'",
        team1: "Bar",
        team1Score: 2,
        team1Image: barcaImage,
        team2: "Mci",
        team2Image: mcityImage,
        team2Score: 3,
        stadiumName: "Camp Nou Stadium",
    },
    {
        title: "UEFA Champions League",
        liveTime: "Live 39'",
        team1: "Bar",
        team1Score: 2,
        team1Image: barcaImage,
        team2: "Mci",
        team2Image: mcityImage,
        team2Score: 3,
        stadiumName: "Camp Nou Stadium",
    },
    {
        title: "UEFA Champions League",
        liveTime: "Live 39'",
        team1: "Bar",
        team1Score: 2,
        team1Image: barcaImage,
        team2: "Mci",
        team2Image: mcityImage,
        team2Score: 3,
        stadiumName: "Camp Nou Stadium",
    },
];

const gamingSlideData = [
    {
        text: "FIFA Champions League",
    },
    {
        text: "FIFA Champions League",
    },
    {
        text: "FIFA Champions League",
    },
    {
        text: "FIFA Champions League",
    },
    {
        text: "FIFA Champions League",
    },
    {
        text: "FIFA Champions League",
    },
]

const gamesCardData = [
    {
        text: "Home Run",
        image: image4
    },
    {
        text: "Flip the Bottle",
        image: image3
    },
    {
        text: "Snow Survival",
        image: image2
    },
    {
        text: "Party Game",
        image: image1
    },
    {
        text: "Tick Tac Toe",
        image: image5
    },
    {
        text: "Penalty Shoots",
        image: image6
    },
    {
        text: "LUDO",
        image: image7
    },
    {
        text: "Rock Paper Scissors",
        image: image8
    },
]

const links = [
    {
        text: "Home",
        path: "/",
    },
    {
        text: "Live Matches",
        path: "/live-matches",
    },
    {
        text: "Gaming",
        path: "/gaming",
    },
    {
        text: "Sports",
        path: "/sports",
    },
    {
        text: "Games",
        path: "/games",
    },
];

const authLinks = [
    {
        icon: googleIcon
    },
    {
        icon: appleIcon
    },
    {
        icon: facebookIcon
    }
]

export { sportsSlideData, items, gamingSlideData, gamesCardData, links, authLinks }
import React from "react";

export default function gloablIconContainer() {
  return (
    <svg style={{ display: "none" }}>
      <symbol
        id="icon-plus"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M6 12H18"
          stroke="#18191B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 18V6"
          stroke="#18191B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-ring"
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M10 5.3667V8.1417"
          stroke="#6A6A6A"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
        />
        <path
          d="M10.0166 1.6665C6.94992 1.6665 4.46658 4.14984 4.46658 7.2165V8.9665C4.46658 9.53317 4.23325 10.3832 3.94158 10.8665L2.88325 12.6332C2.23325 13.7248 2.68325 14.9415 3.88325 15.3415C7.86658 16.6665 12.1749 16.6665 16.1582 15.3415C17.2832 14.9665 17.7666 13.6498 17.1582 12.6332L16.0999 10.8665C15.8082 10.3832 15.5749 9.52484 15.5749 8.9665V7.2165C15.5666 4.1665 13.0666 1.6665 10.0166 1.6665Z"
          stroke="#6A6A6A"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
        />
        <path
          d="M12.7751 15.6831C12.7751 17.2081 11.5251 18.4581 10.0001 18.4581C9.24176 18.4581 8.54176 18.1414 8.04176 17.6414C7.54176 17.1414 7.2251 16.4414 7.2251 15.6831"
          stroke="#6A6A6A"
          strokeWidth="1.5"
          strokeMiterlimit="10"
        />
      </symbol>
      <symbol
        id="sidebar-header"
        width="40"
        height="20"
        viewBox="0 0 40 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_4150_7987)">
          <path
            d="M20 20C31.0457 20 40 15.5228 40 10C40 4.47715 31.0457 0 20 0C8.95431 0 0 4.47715 0 10C0 15.5228 8.95431 20 20 20Z"
            fill="black"
          />
          <path
            d="M19.9997 18.375C30.1478 18.375 38.3745 14.6255 38.3745 10.0002C38.3745 5.37499 30.1478 1.62549 19.9997 1.62549C9.85165 1.62549 1.625 5.37499 1.625 10.0002C1.625 14.6255 9.85165 18.375 19.9997 18.375Z"
            fill="#FFCC00"
          />
          <path
            d="M22.69 8.3538C22.69 8.24278 22.6779 7.99015 22.6411 7.62201C22.5829 7.07059 22.5611 6.88231 22.5266 6.64685L21.3055 6.85022C21.365 7.3378 21.4071 7.71169 21.4319 7.9719C21.4563 8.23169 21.4685 8.41359 21.4685 8.51633C21.4663 8.62648 21.3774 8.68309 21.3262 8.70327C21.2683 8.72829 21.0798 8.80767 20.6963 8.80096H20.4929C20.2271 8.80096 20.0389 8.75352 19.9283 8.65864C19.8167 8.5639 19.7599 8.38917 19.7599 8.13443V7.25654H18.6664C18.6664 8.23252 18.6013 8.41593 18.5645 8.54454C18.5262 8.6585 18.4582 8.81105 18.1784 8.80054C18 8.80063 17.7633 8.76378 17.5931 8.55675C17.5986 8.48601 17.6028 8.40222 17.6053 8.30412C17.6107 8.09344 17.6095 8.05152 17.6095 7.41822H16.5123C16.5214 8.25682 16.3851 8.4918 16.3742 8.51801C16.3609 8.55109 16.262 8.81025 15.9026 8.79843C15.4733 8.7955 15.3705 8.60827 15.3173 8.5138C15.3228 8.44348 15.3266 8.36222 15.3295 8.27001C15.3349 8.10364 15.3337 8.02541 15.3337 7.41906H14.2361C14.2462 8.23372 14.1246 8.44147 14.0575 8.53654C13.942 8.7028 13.7293 8.81375 13.3013 8.80096H13.1371C12.841 8.80466 12.6671 8.73536 12.5481 8.63422C12.3383 8.4488 12.318 8.11608 12.3228 7.94749V4.41064L11.063 4.53275L11.1847 10.3854C11.1664 10.6879 10.7512 10.8691 10.7417 10.8734C10.626 10.9273 10.1944 11.1257 9.47774 11.1172C8.83055 11.1306 8.54245 10.9052 8.49795 10.8734C8.3111 10.738 8.21411 10.5195 8.21753 10.2637C8.21753 9.95777 8.2522 9.74143 8.26764 9.65023C8.34632 9.14086 8.49065 8.57595 8.50553 8.51633L7.53037 8.23128C7.44752 8.45097 7.00331 9.5873 7.00195 10.5471C7.00195 12.4321 8.46068 12.7015 9.39985 12.7012C9.86689 12.7047 10.7291 12.6175 11.4727 12.0506C11.7299 11.8528 12.3408 11.2809 12.3262 10.3033V10.1003C12.3676 10.1468 12.5717 10.3958 13.1371 10.3858H13.2996C13.7601 10.3858 14.3253 10.3097 14.6815 9.77612C15.0816 10.3807 15.6028 10.3875 15.8601 10.3875C16.5641 10.3872 16.8254 10.078 16.9998 9.81696C17.0395 9.87567 17.1853 10.0941 17.5384 10.2519C17.68 10.3158 17.8916 10.3845 18.1401 10.3858C18.7685 10.4009 19.1198 9.89291 19.1952 9.77612C19.2697 9.91788 19.4343 10.1487 19.7847 10.2801C19.8208 10.2935 20.0277 10.3835 20.4958 10.3845H20.6584C21.5378 10.3908 21.9642 10.0365 22.0849 9.93359C22.6761 9.41288 22.69 8.64897 22.69 8.3538Z"
            fill="black"
          />
          <path
            d="M21.8359 6.07801L22.5677 5.34664V5.22453L21.8359 4.49316H21.7142L20.9824 5.22453V5.34664L21.7142 6.07801H21.8359Z"
            fill="black"
          />
          <path
            d="M24.5586 10.3455V4.41162L23.2988 4.53373L23.4209 10.4268L24.5586 10.3455Z"
            fill="black"
          />
          <path
            d="M29.5575 10.9878L28.8665 11.6787L28.1756 10.9878H28.0535L27.3625 11.6787V11.8004L28.0535 12.4914H28.1756L28.8665 11.8004L29.5575 12.4914H29.6792L30.3701 11.8004V11.6787L29.6792 10.9878H29.5575Z"
            fill="black"
          />
          <path
            d="M27.7695 10.3861H27.9325C28.8118 10.3923 29.2384 10.038 29.359 9.93519C29.9501 9.41363 29.9645 8.6495 29.9645 8.35245C29.9645 8.24348 29.9532 7.98339 29.9156 7.62066C29.8585 7.07996 29.8391 6.89881 29.8019 6.64551L28.5809 6.84888C28.6222 7.18593 28.7438 8.17911 28.7438 8.51498C28.7419 8.60562 28.6808 8.67053 28.6015 8.70193C28.5464 8.72574 28.357 8.80629 27.9716 8.79961H27.7687C27.3009 8.81085 27.1325 8.6941 27.0331 8.55161C26.9172 8.38084 26.8257 8.22187 26.6306 7.29646L25.4095 7.62151C25.5341 8.27751 25.6263 8.82081 25.6861 9.2514C25.7459 9.682 25.7757 9.9787 25.7754 10.1415C25.7267 10.4416 25.4649 10.6182 25.3792 10.6699C25.2504 10.7511 24.8415 11.0065 23.9421 11.1979L24.2268 12.5394C25.8421 12.4965 26.8537 11.7041 26.9737 10.0927C27.1976 10.3492 27.5204 10.3902 27.7615 10.3853L27.7695 10.3861Z"
            fill="black"
          />
          <path
            d="M30.6959 10.4268L31.834 10.3455V4.41162L30.5742 4.53373L30.6959 10.4268Z"
            fill="black"
          />
          <path
            d="M16.2656 15.0901L15.2534 13.7153H14.3691V17.221H15.2479V15.2551L15.951 16.2033H16.4521L17.0912 15.2551V17.221H18.05V13.7153H17.1712L16.2656 15.0901Z"
            fill="black"
          />
          <path
            d="M18.5403 14.5094H19.691V17.221H20.6662V14.5094H21.8114V13.7153H18.5403V14.5094Z"
            fill="black"
          />
          <path
            d="M24.752 15.6492L23.1752 13.7153H22.3015V17.221H23.1807V15.2176L24.8266 17.221H25.6312V13.7153H24.752V15.6492Z"
            fill="black"
          />
        </g>
        <defs>
          <clipPath id="clip0_4150_7987">
            <rect width="40" height="20" fill="white" />
          </clipPath>
        </defs>
      </symbol>
      <symbol
        id="icon-lock"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M6 10V8C6 4.69 7 2 12 2C17 2 18 4.69 18 8V10"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 22H7C3 22 2 21 2 17V15C2 11 3 10 7 10H17C21 10 22 11 22 15V17C22 21 21 22 17 22Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.9965 16H16.0054"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.9955 16H12.0045"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.99451 16H8.00349"
          stroke="#292D32"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-eye"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M15.58 12C15.58 13.98 13.98 15.58 12 15.58C10.02 15.58 8.42004 13.98 8.42004 12C8.42004 10.02 10.02 8.41998 12 8.41998C13.98 8.41998 15.58 10.02 15.58 12Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 20.27C15.53 20.27 18.82 18.19 21.11 14.59C22.01 13.18 22.01 10.81 21.11 9.39997C18.82 5.79997 15.53 3.71997 12 3.71997C8.46997 3.71997 5.17997 5.79997 2.88997 9.39997C1.98997 10.81 1.98997 13.18 2.88997 14.59C5.17997 18.19 8.46997 20.27 12 20.27Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-eye-close"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M14.53 9.46998L9.47004 14.53C8.82004 13.88 8.42004 12.99 8.42004 12C8.42004 10.02 10.02 8.41998 12 8.41998C12.99 8.41998 13.88 8.81998 14.53 9.46998Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.82 5.76998C16.07 4.44998 14.07 3.72998 12 3.72998C8.46997 3.72998 5.17997 5.80998 2.88997 9.40998C1.98997 10.82 1.98997 13.19 2.88997 14.6C3.67997 15.84 4.59997 16.91 5.59997 17.77"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.42004 19.53C9.56004 20.01 10.77 20.27 12 20.27C15.53 20.27 18.82 18.19 21.11 14.59C22.01 13.18 22.01 10.81 21.11 9.39999C20.78 8.87999 20.42 8.38999 20.05 7.92999"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.5099 12.7C15.2499 14.11 14.0999 15.26 12.6899 15.52"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.47 14.53L2 22"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 2L14.53 9.47"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-user"
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M9.99992 10.0001C12.3011 10.0001 14.1666 8.1346 14.1666 5.83341C14.1666 3.53223 12.3011 1.66675 9.99992 1.66675C7.69873 1.66675 5.83325 3.53223 5.83325 5.83341C5.83325 8.1346 7.69873 10.0001 9.99992 10.0001Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.1582 18.3333C17.1582 15.1083 13.9499 12.5 9.99988 12.5C6.04988 12.5 2.84155 15.1083 2.84155 18.3333"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-arrow-down"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M13.2797 5.9668L8.93306 10.3135C8.41973 10.8268 7.57973 10.8268 7.06639 10.3135L2.71973 5.9668"
          stroke="#292D32"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-colored-arrow-down"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="color-9"
      >
        <path
          d="M13.2797 5.9668L8.93306 10.3135C8.41973 10.8268 7.57973 10.8268 7.06639 10.3135L2.71973 5.9668"
          stroke=""
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        id="icon-arrow-down-2"
      >
        <path
          d="M12.0465 10.1201L7.99979 14.1668L3.95312 10.1201"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M8 2.83301V14.053"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </symbol>
      <symbol
        id="arrow"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="16" cy="16" r="15.5" stroke="#F2F2F3" />
        <path
          d="M20.3194 18.0296L20.3194 12.3067L14.5966 12.3067"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.3055 20.3205L20.2393 12.3867"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-sites"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6.70001 18H4.15002C2.72002 18 2 17.28 2 15.85V4.15002C2 2.72002 2.72002 2 4.15002 2H8.45001C9.88001 2 10.6 2.72002 10.6 4.15002V6"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.3699 8.41998V19.58C17.3699 21.19 16.57 22 14.96 22H9.11993C7.50993 22 6.69995 21.19 6.69995 19.58V8.41998C6.69995 6.80998 7.50993 6 9.11993 6H14.96C16.57 6 17.3699 6.80998 17.3699 8.41998Z"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3999 6V4.15002C13.3999 2.72002 14.1199 2 15.5499 2H19.8499C21.2799 2 21.9999 2.72002 21.9999 4.15002V15.85C21.9999 17.28 21.2799 18 19.8499 18H17.3699"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 11H14"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 14H14"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 22V19"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="header__svg"
        width="661"
        height="114"
        viewBox="0 0 661 114"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M167 57C99.7008 42.754 0.5 -0.5 0.5 -0.5H661.5V113.5C661.5 113.5 594.521 56.9731 544 34.5C409.242 -25.4445 311.292 87.5441 167 57Z"
          fill="url(#paint0_linear_4150_8066)"
          fillOpacity="0.4"
        />
        <defs>
          <linearGradient
            id="paint0_linear_4150_8066"
            x1="654.5"
            y1="-4.78132e-06"
            x2="-89.5"
            y2="67"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFCC00" stopOpacity="0.3" />
            <stop offset="0.505" stopColor="#F6C821" stopOpacity="0.198" />
            <stop offset="1" stopColor="#EDC541" stopOpacity="0" />
          </linearGradient>
        </defs>
      </symbol>
      <symbol
        id="arrow-btn"
        width="calc(10px + 0.5vw)"
        height="9"
        viewBox="0 0 16 9"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14.5999 1.4585L9.16657 6.89183C8.5249 7.5335 7.4749 7.5335 6.83324 6.89183L1.3999 1.4585"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-sidebar-dashboard"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.33325 6.66683H4.66659C5.99992 6.66683 6.66658 6.00016 6.66658 4.66683V3.3335C6.66658 2.00016 5.99992 1.3335 4.66659 1.3335H3.33325C1.99992 1.3335 1.33325 2.00016 1.33325 3.3335V4.66683C1.33325 6.00016 1.99992 6.66683 3.33325 6.66683Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.3333 6.66683H12.6666C13.9999 6.66683 14.6666 6.00016 14.6666 4.66683V3.3335C14.6666 2.00016 13.9999 1.3335 12.6666 1.3335H11.3333C9.99992 1.3335 9.33325 2.00016 9.33325 3.3335V4.66683C9.33325 6.00016 9.99992 6.66683 11.3333 6.66683Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.3333 14.6668H12.6666C13.9999 14.6668 14.6666 14.0002 14.6666 12.6668V11.3335C14.6666 10.0002 13.9999 9.3335 12.6666 9.3335H11.3333C9.99992 9.3335 9.33325 10.0002 9.33325 11.3335V12.6668C9.33325 14.0002 9.99992 14.6668 11.3333 14.6668Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.33325 14.6668H4.66659C5.99992 14.6668 6.66658 14.0002 6.66658 12.6668V11.3335C6.66658 10.0002 5.99992 9.3335 4.66659 9.3335H3.33325C1.99992 9.3335 1.33325 10.0002 1.33325 11.3335V12.6668C1.33325 14.0002 1.99992 14.6668 3.33325 14.6668Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-sidebar-alarms"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7.99984 9.33366C8.73622 9.33366 9.33317 8.73671 9.33317 8.00033C9.33317 7.26395 8.73622 6.66699 7.99984 6.66699C7.26346 6.66699 6.6665 7.26395 6.6665 8.00033C6.6665 8.73671 7.26346 9.33366 7.99984 9.33366Z"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M13.3335 12C14.1735 10.8867 14.6668 9.5 14.6668 8C14.6668 6.5 14.1735 5.11333 13.3335 4"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M2.66683 4C1.82683 5.11333 1.3335 6.5 1.3335 8C1.3335 9.5 1.82683 10.8867 2.66683 12"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M11.2002 10.3996C11.7002 9.73295 12.0002 8.89961 12.0002 7.99961C12.0002 7.09961 11.7002 6.26628 11.2002 5.59961"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M4.80001 5.59961C4.30001 6.26628 4 7.09961 4 7.99961C4 8.89961 4.30001 9.73295 4.80001 10.3996"
          stroke="#292D32"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </symbol>
      <symbol
        id="icon-sidebar-map-view"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14.6668 5.99968V9.99968C14.6668 11.6664 14.3335 12.833 13.5868 13.5864L9.3335 9.33302L14.4868 4.17969C14.6068 4.70635 14.6668 5.30635 14.6668 5.99968Z"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M14.4868 4.17968L4.18016 14.4863C2.17349 14.0263 1.3335 12.6397 1.3335 9.99967V5.99967C1.3335 2.66634 2.66683 1.33301 6.00016 1.33301H10.0002C12.6402 1.33301 14.0268 2.17301 14.4868 4.17968Z"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M13.5869 13.5863C12.8335 14.333 11.6668 14.6663 10.0002 14.6663H6.00018C5.30685 14.6663 4.70684 14.6063 4.18018 14.4863L9.33352 9.33301L13.5869 13.5863Z"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M4.16018 5.32047C4.61351 3.36714 7.54685 3.36714 8.00018 5.32047C8.26018 6.46714 7.54017 7.44047 6.90684 8.04047C6.44684 8.48047 5.72019 8.48047 5.25352 8.04047C4.62019 7.44047 3.89351 6.46714 4.16018 5.32047Z"
          stroke="#44474B"
        ></path>
        <path
          d="M6.06307 5.80013H6.06906"
          stroke="#292D32"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </symbol>
      <symbol
        id="icon-sidebar-sites"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4.46684 11.9997H2.76685C1.81351 11.9997 1.3335 11.5197 1.3335 10.5663V2.76636C1.3335 1.81302 1.81351 1.33301 2.76685 1.33301H5.6335C6.58684 1.33301 7.06681 1.81302 7.06681 2.76636V3.99967"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M11.5801 5.61332V13.0533C11.5801 14.1267 11.0468 14.6667 9.97347 14.6667H6.08012C5.00679 14.6667 4.4668 14.1267 4.4668 13.0533V5.61332C4.4668 4.53999 5.00679 4 6.08012 4H9.97347C11.0468 4 11.5801 4.53999 11.5801 5.61332Z"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M8.93359 3.99967V2.76636C8.93359 1.81302 9.41357 1.33301 10.3669 1.33301H13.2336C14.1869 1.33301 14.6669 1.81302 14.6669 2.76636V10.5663C14.6669 11.5197 14.1869 11.9997 13.2336 11.9997H11.5802"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M6.6665 7.33301H9.33317"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M6.6665 9.33301H9.33317"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M8 14.667V12.667"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </symbol>
      <symbol
        id="icon-sidebar-reports"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M14.6668 7.3335V11.3335C14.6668 14.0002 14.0002 14.6668 11.3335 14.6668H4.66683C2.00016 14.6668 1.3335 14.0002 1.3335 11.3335V4.66683C1.3335 2.00016 2.00016 1.3335 4.66683 1.3335H5.66683C6.66683 1.3335 6.88683 1.62683 7.26683 2.1335L8.26683 3.46683C8.52016 3.80016 8.66683 4.00016 9.3335 4.00016H11.3335C14.0002 4.00016 14.6668 4.66683 14.6668 7.3335Z"
          stroke="#44474B"
          strokeMiterlimit="10"
        />
        <path
          d="M5.3335 1.3335H11.3335C12.6668 1.3335 13.3335 2.00016 13.3335 3.3335V4.2535"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-sidebar-missions"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5.33338 14.6667H10.6667C13.3467 14.6667 13.8267 13.5933 13.9667 12.2867L14.4667 6.95333C14.6467 5.32667 14.18 4 11.3334 4H4.66671C1.82005 4 1.35338 5.32667 1.53338 6.95333L2.03338 12.2867C2.17338 13.5933 2.65338 14.6667 5.33338 14.6667Z"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M5.3335 3.99967V3.46634C5.3335 2.28634 5.3335 1.33301 7.46683 1.33301H8.5335C10.6668 1.33301 10.6668 2.28634 10.6668 3.46634V3.99967"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M9.33317 8.66667V9.33333C9.33317 9.34 9.33317 9.34 9.33317 9.34667C9.33317 10.0733 9.3265 10.6667 7.99984 10.6667C6.67984 10.6667 6.6665 10.08 6.6665 9.35333V8.66667C6.6665 8 6.6665 8 7.33317 8H8.6665C9.33317 8 9.33317 8 9.33317 8.66667Z"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M14.4335 7.33301C12.8935 8.45301 11.1335 9.11967 9.3335 9.34634"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M1.74658 7.51367C3.24658 8.54034 4.93992 9.16034 6.66658 9.35367"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </symbol>
      <symbol
        id="icon-sidebar-users"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12.0002 4.77301C11.9602 4.76634 11.9135 4.76634 11.8735 4.77301C10.9535 4.73968 10.2202 3.98634 10.2202 3.05301C10.2202 2.09968 10.9869 1.33301 11.9402 1.33301C12.8935 1.33301 13.6602 2.10634 13.6602 3.05301C13.6535 3.98634 12.9202 4.73968 12.0002 4.77301Z"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M11.3135 9.62645C12.2268 9.77978 13.2335 9.61978 13.9401 9.14645C14.8801 8.51978 14.8801 7.49312 13.9401 6.86645C13.2268 6.39312 12.2068 6.23311 11.2935 6.39311"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M3.97983 4.77301C4.01983 4.76634 4.06649 4.76634 4.10649 4.77301C5.02649 4.73968 5.75982 3.98634 5.75982 3.05301C5.75982 2.09968 4.99316 1.33301 4.03983 1.33301C3.08649 1.33301 2.31982 2.10634 2.31982 3.05301C2.32649 3.98634 3.05983 4.73968 3.97983 4.77301Z"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M4.66663 9.62645C3.75329 9.77978 2.74663 9.61978 2.03996 9.14645C1.09996 8.51978 1.09996 7.49312 2.03996 6.86645C2.75329 6.39312 3.77329 6.23311 4.68663 6.39311"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M8.00021 9.75348C7.96021 9.74681 7.91355 9.74681 7.87355 9.75348C6.95355 9.72015 6.22021 8.96681 6.22021 8.03348C6.22021 7.08014 6.98688 6.31348 7.94021 6.31348C8.89355 6.31348 9.66021 7.08681 9.66021 8.03348C9.65355 8.96681 8.92021 9.72681 8.00021 9.75348Z"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M6.05998 11.8532C5.11998 12.4799 5.11998 13.5066 6.05998 14.1332C7.12665 14.8466 8.87331 14.8466 9.93998 14.1332C10.88 13.5066 10.88 12.4799 9.93998 11.8532C8.87998 11.1466 7.12665 11.1466 6.05998 11.8532Z"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </symbol>
      <symbol
        id="people"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 4.77301C11.96 4.76634 11.9133 4.76634 11.8733 4.77301C10.9533 4.73968 10.22 3.98634 10.22 3.05301C10.22 2.09968 10.9866 1.33301 11.94 1.33301C12.8933 1.33301 13.66 2.10634 13.66 3.05301C13.6533 3.98634 12.92 4.73968 12 4.77301Z"
          stroke="#906E3E"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.3132 9.62645C12.2265 9.77978 13.2332 9.61978 13.9399 9.14645C14.8799 8.51978 14.8799 7.49312 13.9399 6.86645C13.2265 6.39312 12.2065 6.23311 11.2932 6.39311"
          stroke="#906E3E"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.98007 4.77301C4.02007 4.76634 4.06674 4.76634 4.10674 4.77301C5.02674 4.73968 5.76007 3.98634 5.76007 3.05301C5.76007 2.09968 4.9934 1.33301 4.04007 1.33301C3.08674 1.33301 2.32007 2.10634 2.32007 3.05301C2.32674 3.98634 3.06007 4.73968 3.98007 4.77301Z"
          stroke="#906E3E"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.66663 9.62645C3.75329 9.77978 2.74663 9.61978 2.03996 9.14645C1.09996 8.51978 1.09996 7.49312 2.03996 6.86645C2.75329 6.39312 3.77329 6.23311 4.68663 6.39311"
          stroke="#906E3E"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.99997 9.75348C7.95997 9.74681 7.9133 9.74681 7.8733 9.75348C6.9533 9.72015 6.21997 8.96681 6.21997 8.03348C6.21997 7.08014 6.98664 6.31348 7.93997 6.31348C8.8933 6.31348 9.65997 7.08681 9.65997 8.03348C9.6533 8.96681 8.91997 9.72681 7.99997 9.75348Z"
          stroke="#906E3E"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.05998 11.8532C5.11998 12.4799 5.11998 13.5066 6.05998 14.1332C7.12665 14.8466 8.87331 14.8466 9.93998 14.1332C10.88 13.5066 10.88 12.4799 9.93998 11.8532C8.87998 11.1466 7.12665 11.1466 6.05998 11.8532Z"
          stroke="#906E3E"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-alarm"
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="21"
        viewBox="0 0 20 21"
        fill="none"
      >
        <path
          d="M1.66675 18.834H18.3334"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 5.5C5.85833 5.5 2.5 8.85833 2.5 13V18.8333H17.5V13C17.5 8.85833 14.1417 5.5 10 5.5Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 2.16602V2.99935"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.33325 3.83398L4.16659 4.66732"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.6666 3.83398L15.8333 4.66732"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        width="20"
        height="21"
        viewBox="0 0 20 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        id="icon-colored-people"
      >
        <path
          d="M14.9979 6.46651C14.9479 6.45817 14.8896 6.45817 14.8396 6.46651C13.6896 6.42484 12.7729 5.48317 12.7729 4.31651C12.7729 3.12484 13.7313 2.1665 14.9229 2.1665C16.1146 2.1665 17.0729 3.13317 17.0729 4.31651C17.0646 5.48317 16.1479 6.42484 14.9979 6.46651Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.1397 12.5333C15.2814 12.725 16.5398 12.525 17.4231 11.9333C18.5981 11.15 18.5981 9.86664 17.4231 9.08331C16.5314 8.49164 15.2564 8.29163 14.1147 8.49163"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.97295 6.46651C5.02295 6.45817 5.08128 6.45817 5.13128 6.46651C6.28128 6.42484 7.19795 5.48317 7.19795 4.31651C7.19795 3.12484 6.23962 2.1665 5.04795 2.1665C3.85628 2.1665 2.89795 3.13317 2.89795 4.31651C2.90628 5.48317 3.82295 6.42484 4.97295 6.46651Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.83109 12.5333C4.68942 12.725 3.43109 12.525 2.54775 11.9333C1.37275 11.15 1.37275 9.86664 2.54775 9.08331C3.43942 8.49164 4.71442 8.29163 5.85609 8.49163"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.9999 12.6916C9.9499 12.6833 9.89157 12.6833 9.84157 12.6916C8.69157 12.6499 7.7749 11.7083 7.7749 10.5416C7.7749 9.34994 8.73323 8.3916 9.9249 8.3916C11.1166 8.3916 12.0749 9.35827 12.0749 10.5416C12.0666 11.7083 11.1499 12.6583 9.9999 12.6916Z"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.5751 15.3168C6.4001 16.1001 6.4001 17.3835 7.5751 18.1668C8.90843 19.0585 11.0918 19.0585 12.4251 18.1668C13.6001 17.3835 13.6001 16.1001 12.4251 15.3168C11.1001 14.4335 8.90843 14.4335 7.5751 15.3168Z"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="none"
        id="icon-measage"
      >
        <path
          d="M18.3332 6.19206V11.1921C18.3332 12.4421 17.9165 13.4837 17.1832 14.2171C16.4582 14.9421 15.4165 15.3587 14.1665 15.3587V17.1337C14.1665 17.8004 13.4248 18.2004 12.8748 17.8338L9.1665 15.3587H7.39984C7.46651 15.1087 7.49984 14.8504 7.49984 14.5837C7.49984 13.7337 7.17484 12.9504 6.6415 12.3587C6.0415 11.6754 5.14984 11.2504 4.1665 11.2504C3.23317 11.2504 2.38317 11.6337 1.77484 12.2587C1.69984 11.9254 1.6665 11.5671 1.6665 11.1921V6.19206C1.6665 3.69206 3.33317 2.02539 5.83317 2.02539H14.1665C16.6665 2.02539 18.3332 3.69206 18.3332 6.19206Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.50016 14.5833C7.50016 14.85 7.46683 15.1083 7.40017 15.3583C7.32517 15.6917 7.19184 16.0167 7.01684 16.3C6.44184 17.2667 5.3835 17.9167 4.16683 17.9167C3.3085 17.9167 2.53349 17.5916 1.95016 17.0583C1.70016 16.8416 1.48348 16.5833 1.31682 16.3C1.00848 15.8 0.833496 15.2083 0.833496 14.5833C0.833496 13.6833 1.19183 12.8584 1.77517 12.2584C2.3835 11.6334 3.2335 11.25 4.16683 11.25C5.15016 11.25 6.04183 11.675 6.64183 12.3583C7.17516 12.95 7.50016 13.7333 7.50016 14.5833Z"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.40812 14.5664H2.9248"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.1665 13.3496V15.8413"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.0835 8.75H12.9168"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-search"
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="21"
        viewBox="0 0 20 21"
        fill="none"
      >
        <path
          d="M9.58341 17.9993C13.9557 17.9993 17.5001 14.4549 17.5001 10.0827C17.5001 5.71043 13.9557 2.16602 9.58341 2.16602C5.21116 2.16602 1.66675 5.71043 1.66675 10.0827C1.66675 14.4549 5.21116 17.9993 9.58341 17.9993Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.3334 18.8327L16.6667 17.166"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-minus"
        xmlns="http://www.w3.org/2000/svg"
        width="25"
        height="25"
        viewBox="0 0 25 25"
        fill="none"
      >
        <path
          d="M6.29688 12.5H18.2969"
          stroke="#44474B"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-arrow-up"
        xmlns="http://www.w3.org/2000/svg"
        width="25"
        height="25"
        viewBox="0 0 25 25"
        fill="none"
      >
        <path
          d="M20.1339 15.5506L13.6139 9.03062C12.8439 8.26063 11.5839 8.26063 10.8139 9.03062L4.29395 15.5506"
          stroke="#44474B"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-arrow-right"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M9.62012 3.95312L13.6668 7.99979L9.62012 12.0465"
          stroke="#BCBFC2"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M2.33325 8H13.5533"
          stroke="#BCBFC2"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-colord-copy"
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="21"
        viewBox="0 0 20 21"
        fill="none"
      >
        <path
          d="M13.3334 11.2493V14.7494C13.3334 17.666 12.1667 18.8327 9.25008 18.8327H5.75008C2.83341 18.8327 1.66675 17.666 1.66675 14.7494V11.2493C1.66675 8.33268 2.83341 7.16602 5.75008 7.16602H9.25008C12.1667 7.16602 13.3334 8.33268 13.3334 11.2493Z"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.3334 6.24935V9.74935C18.3334 12.666 17.1667 13.8327 14.2501 13.8327H13.3334V11.2493C13.3334 8.33268 12.1667 7.16602 9.25008 7.16602H6.66675V6.24935C6.66675 3.33268 7.83341 2.16602 10.7501 2.16602H14.2501C17.1667 2.16602 18.3334 3.33268 18.3334 6.24935Z"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        id="icon-arrow-left"
      >
        <path
          d="M9.57 5.92969L3.5 11.9997L9.57 18.0697"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20.4999 12H3.66992"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-color-trash"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M17.5 4.98307C14.725 4.70807 11.9333 4.56641 9.15 4.56641C7.5 4.56641 5.85 4.64974 4.2 4.81641L2.5 4.98307"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.08325 4.14102L7.26659 3.04935C7.39992 2.25768 7.49992 1.66602 8.90825 1.66602H11.0916C12.4999 1.66602 12.6083 2.29102 12.7333 3.05768L12.9166 4.14102"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.7084 7.61719L15.1667 16.0089C15.0751 17.3172 15.0001 18.3339 12.6751 18.3339H7.32508C5.00008 18.3339 4.92508 17.3172 4.83341 16.0089L4.29175 7.61719"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.6084 13.75H11.3834"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.91675 10.416H12.0834"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-color-edit"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M9.16675 1.66602H7.50008C3.33341 1.66602 1.66675 3.33268 1.66675 7.49935V12.4993C1.66675 16.666 3.33341 18.3327 7.50008 18.3327H12.5001C16.6667 18.3327 18.3334 16.666 18.3334 12.4993V10.8327"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3666 2.51639L6.7999 9.08306C6.5499 9.33306 6.2999 9.82472 6.2499 10.1831L5.89157 12.6914C5.75823 13.5997 6.3999 14.2331 7.30823 14.1081L9.81657 13.7497C10.1666 13.6997 10.6582 13.4497 10.9166 13.1997L17.4832 6.63306C18.6166 5.49972 19.1499 4.18306 17.4832 2.51639C15.8166 0.849722 14.4999 1.38306 13.3666 2.51639Z"
          stroke="#FFCB05"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.425 3.45898C12.9834 5.45065 14.5417 7.00898 16.5417 7.57565"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol
        id="icon-close"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="size-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 18 18 6M6 6l12 12"
        />
      </symbol>
      <symbol
        id="icon-timepicker"
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M6.6665 1.66797V4.16797"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3335 1.66797V4.16797"
          stroke="#44474B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3333 2.91797C16.1083 3.06797 17.5 4.1263 17.5 8.04297V13.193C17.5 16.6263 16.6667 18.343 12.5 18.343H7.5C3.33333 18.343 2.5 16.6263 2.5 13.193V8.04297C2.5 4.1263 3.89167 3.0763 6.66667 2.91797H13.3333Z"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.2918 14.668H2.7085"
          stroke="#292D32"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.99984 6.875C8.97484 6.875 8.10817 7.43333 8.10817 8.51667C8.10817 9.03333 8.34984 9.425 8.7165 9.675C8.20817 9.975 7.9165 10.4583 7.9165 11.025C7.9165 12.0583 8.70817 12.7 9.99984 12.7C11.2832 12.7 12.0832 12.0583 12.0832 11.025C12.0832 10.4583 11.7915 9.96667 11.2748 9.675C11.6498 9.41667 11.8832 9.03333 11.8832 8.51667C11.8832 7.43333 11.0248 6.875 9.99984 6.875ZM9.99984 9.24167C9.5665 9.24167 9.24984 8.98333 9.24984 8.575C9.24984 8.15833 9.5665 7.91667 9.99984 7.91667C10.4332 7.91667 10.7498 8.15833 10.7498 8.575C10.7498 8.98333 10.4332 9.24167 9.99984 9.24167ZM9.99984 11.6667C9.44984 11.6667 9.04984 11.3917 9.04984 10.8917C9.04984 10.3917 9.44984 10.125 9.99984 10.125C10.5498 10.125 10.9498 10.4 10.9498 10.8917C10.9498 11.3917 10.5498 11.6667 9.99984 11.6667Z"
          fill="#292D32"
        />
      </symbol>
    </svg>
  );
}

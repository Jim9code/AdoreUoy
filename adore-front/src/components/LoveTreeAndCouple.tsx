"use client";

export default function LoveTreeAndCouple() {
  return (
    <svg
      viewBox="0 0 1100 850"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full pointer-events-none select-none text-[#2a1c1b] overflow-visible"
    >
      <defs>
        {/* Bark gradient for natural wood depth */}
        <linearGradient id="barkGradient" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#1E1211" />
          <stop offset="60%" stopColor="#35201D" />
          <stop offset="100%" stopColor="#4A2F2B" />
        </linearGradient>

        {/* Sunset glow behind the lovers on the horizon */}
        <radialGradient id="loversSunsetGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F9BE9B" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#F9BE9B" stopOpacity="0" />
        </radialGradient>

        {/* Earthen ground inscription path following the knoll contour */}
        <path
          id="groundTextPath"
          d="M 330 818 C 510 792, 690 768, 890 762"
          fill="none"
        />
      </defs>

      {/* Atmospheric sunset halo in line of sight of lovers */}
      <circle cx="680" cy="650" r="160" fill="url(#loversSunsetGlow)" />

      {/* ============================================================== */}
      {/* 1. EARTHEN KNOLL & GRASSY RIDGE (ACROSS RIGHT SIDE)             */}
      {/* ============================================================== */}
      <g opacity="0.95">
        {/* Soft curving ground silhouette */}
        <path
          d="M 280 800 C 450 780, 680 735, 1100 755 L 1100 850 L 280 850 Z"
          fill="#EDE2D3"
          opacity="0.35"
        />
        <path
          d="M 250 805 C 480 780, 720 735, 1100 755"
          stroke="#4D3732"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 400 815 C 600 785, 820 750, 1100 770"
          stroke="#7A6059"
          strokeWidth="1.2"
          strokeDasharray="5 7"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Poetic inscription etched softly into the earth right behind the lovers */}
        <g id="ground-inscription">
          <text>
            <textPath
              href="#groundTextPath"
              startOffset="50%"
              textAnchor="middle"
              fontFamily="'Italiana', serif"
              fontStyle="italic"
              fontSize="15.5"
              fill="#4A2F2A"
              letterSpacing="0.04em"
              opacity="0.82"
            >
              “I made this little corner of the internet just for you.”
            </textPath>
          </text>
        </g>

        {/* Grass blades near the lovers */}
        <path d="M 720 755 C 716 738, 710 725, 700 715" stroke="#4D3732" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 726 755 C 728 738, 735 726, 745 718" stroke="#4D3732" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 732 755 C 733 732, 730 718, 722 710" stroke="#4D3732" strokeWidth="1.2" strokeLinecap="round" />

        <path d="M 875 745 C 872 730, 866 720, 858 712" stroke="#4D3732" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 882 745 C 885 728, 892 718, 902 710" stroke="#4D3732" strokeWidth="1.5" strokeLinecap="round" />

        {/* Wildflowers in the grass */}
        <circle cx="700" cy="713" r="3.2" fill="#9F3341" opacity="0.9" />
        <circle cx="745" cy="716" r="3" fill="#C58591" opacity="0.9" />
        <circle cx="858" cy="710" r="3.2" fill="#9F3341" opacity="0.9" />
        <circle cx="902" cy="708" r="3" fill="#C58591" opacity="0.9" />
        <circle cx="712" cy="735" r="2.5" fill="#D4AF37" opacity="0.85" />
        <circle cx="888" cy="732" r="2.5" fill="#D4AF37" opacity="0.85" />
      </g>

      {/* ============================================================== */}
      {/* 2. THE SEATED LOVERS (PROUDLY ON THE RIGHT, BACKS FACING US)   */}
      {/* ============================================================== */}
      <g id="seated-lovers">
        {/* Soft ground shadow beneath lovers */}
        <ellipse cx="795" cy="758" rx="80" ry="11" fill="#2E1B18" opacity="0.25" />

        {/* --- Male Figure (Seated Left, arm around her) --- */}
        {/* Male Head */}
        <path
          d="M 762 622 C 755 613, 756 597, 767 588 C 779 578, 795 581, 800 594 C 803 606, 797 619, 786 625 C 776 629, 767 628, 762 622 Z"
          fill="#1F1211"
          stroke="#1F1211"
          strokeWidth="1.5"
        />
        {/* Male Hair line */}
        <path
          d="M 760 610 C 756 596, 766 583, 779 579 C 793 576, 804 586, 802 599 C 793 597, 781 599, 770 607 Z"
          fill="#140B0A"
        />

        {/* Male Back & Shoulders */}
        <path
          d="M 766 625 
             C 754 633, 734 648, 730 680 
             C 726 710, 731 738, 738 756
             L 792 757
             C 788 732, 787 702, 785 672
             C 783 654, 777 632, 766 625 Z"
          fill="#271715"
          stroke="#271715"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Male Left Arm reaching around her shoulders */}
        <path
          d="M 778 644 
             C 792 646, 812 651, 825 663 
             C 835 673, 840 687, 835 704"
          stroke="#1E1110"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* Male Hand on her shoulder */}
        <ellipse cx="834" cy="704" rx="5.5" ry="4" fill="#321D1A" transform="rotate(-15 834 704)" />

        {/* --- Female Figure (Seated Right, head resting on his shoulder) --- */}
        {/* Female Head leaning against him */}
        <path
          d="M 798 630 
             C 793 621, 798 607, 809 600 C 821 593, 835 597, 840 610 C 844 622, 837 636, 825 641 C 814 645, 803 640, 798 630 Z"
          fill="#1F1211"
          stroke="#1F1211"
          strokeWidth="1.5"
        />
        {/* Female Long Hair cascading gracefully down her back */}
        <path
          d="M 805 605 
             C 814 597, 831 599, 837 610 
             C 843 622, 842 644, 839 665 
             C 837 686, 833 703, 828 720 
             C 824 708, 821 683, 819 662 
             C 815 640, 807 619, 805 605 Z"
          fill="#140B0A"
        />

        {/* Female Back & Torso */}
        <path
          d="M 803 645 
             C 817 656, 837 670, 838 697 
             C 840 723, 840 742, 838 757
             L 786 757
             C 790 732, 794 702, 798 674
             C 800 654, 799 642, 803 645 Z"
          fill="#311C19"
          stroke="#311C19"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Contour fabric folds */}
        <path d="M 738 692 C 743 716, 748 738, 757 755" stroke="#4F332E" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        <path d="M 829 704 C 827 726, 824 742, 820 756" stroke="#4F332E" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* ============================================================== */}
      {/* 3. THE GRAND LOVE TREE (TALL, ROOTED FAR RIGHT, ARCHING OVER)   */}
      {/* ============================================================== */}
      <g id="grand-love-tree">
        {/* Strong roots spreading into the hill on the far right */}
        <path
          d="M 910 750 C 925 760, 945 770, 970 776 
             M 955 750 C 975 762, 1010 770, 1050 774 
             M 980 750 C 1010 758, 1055 762, 1090 765"
          stroke="#261614"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Majestic Tall Organic Trunk */}
        <path
          d="M 925 755 
             C 932 680, 924 580, 940 470 
             C 952 390, 962 320, 944 240 
             C 938 215, 925 190, 900 160
             C 912 178, 931 208, 952 232
             C 976 262, 992 335, 984 420
             C 976 500, 984 610, 995 755
             Z"
          fill="url(#barkGradient)"
          stroke="#201211"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Tree Bark Lines */}
        <path
          d="M 940 720 C 945 635, 940 550, 952 465 C 959 405, 961 345, 952 290"
          stroke="#4D332F"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M 962 730 C 968 645, 964 560, 971 490 C 976 430, 976 370, 968 310"
          stroke="#4D332F"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Subtle Carved Heart in the Bark */}
        <path
          d="M 955 520 C 951 513, 955 507, 961 510 C 966 512, 966 520, 955 530 C 944 520, 944 512, 949 510 C 955 507, 959 513, 955 520 Z"
          fill="#160C0B"
          opacity="0.9"
        />

        {/* ============================================================== */}
        {/* SWEEPING CANOPY BRANCHES (ARCHING HIGH AND FAR LEFT OVER CARDS)*/}
        {/* ============================================================== */}

        {/* Branch 1: High Majestic Canopy Arch (Extends to x: 50, y: 110) */}
        <path
          d="M 925 190 
             C 875 120, 775 55, 625 35 
             C 495 18, 340 30, 185 75 
             C 130 92, 85 115, 45 150"
          stroke="#261614"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Branch 1 Secondary Twigs */}
        <path
          d="M 640 37 C 560 18, 450 12, 320 28 C 225 40, 140 65, 75 100"
          stroke="#35201D"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 385 24 C 305 5, 220 4, 145 18"
          stroke="#442A26"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 210 68 C 150 90, 100 120, 50 160"
          stroke="#442A26"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Branch 2: Mid Canopy Arch (Drapes gracefully at y: 150 to 280) */}
        <path
          d="M 935 228 
             C 850 190, 725 150, 560 140 
             C 415 130, 275 150, 145 200 
             C 105 218, 70 242, 35 275"
          stroke="#2B1A17"
          strokeWidth="4.8"
          strokeLinecap="round"
        />
        {/* Branch 2 Secondary Twigs */}
        <path
          d="M 580 142 C 490 152, 400 185, 295 235 C 230 266, 175 305, 120 350"
          stroke="#38221F"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M 430 172 C 365 210, 305 255, 245 310"
          stroke="#492E2A"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Branch 3: Lower Canopy Drape (Frames upper right of cards) */}
        <path
          d="M 945 300 
             C 875 275, 785 255, 670 250 
             C 565 245, 470 265, 370 310 
             C 305 340, 250 380, 200 430"
          stroke="#301D1A"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M 685 252 C 605 275, 530 315, 450 370"
          stroke="#402824"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Branch 4: Right Crown Balance (Fans gracefully to top-right edge) */}
        <path
          d="M 955 200 
             C 1010 140, 1070 90, 1145 60"
          stroke="#2C1B18"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M 1000 155 C 1050 130, 1100 110, 1160 100"
          stroke="#3D2622"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

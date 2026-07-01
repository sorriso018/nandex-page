/*
================================================================
PROJETO : NANDEX INFORMÁTICA
ARQUIVO : main.js
VERSÃO  : 2.0
================================================================
*/


/*
================================================================
CARREGAMENTO
================================================================
*/

document.addEventListener(
    "DOMContentLoaded",
    function(){

        console.log(
            "Nandex carregada."
        );

        iniciarMenuMobile();

    }
);


/*
================================================================
MENU MOBILE
================================================================
*/

function iniciarMenuMobile(){

    const botao =
        document.querySelector(
            ".mobile-menu"
        );

    const menu =
        document.querySelector(
            ".menu"
        );

    if(!botao || !menu)
        return;

    botao.addEventListener(
        "click",
        function(){

            if(
                menu.style.display
                ===
                "flex"
            ){

                menu.style.display =
                    "none";

            }
            else{

                menu.style.display =
                    "flex";

                menu.style.flexDirection =
                    "column";

                menu.style.position =
                    "absolute";

                menu.style.top =
                    "80px";

                menu.style.right =
                    "20px";

                menu.style.background =
                    "#081321";

                menu.style.padding =
                    "20px";

                menu.style.borderRadius =
                    "10px";

            }

        }
    );

}
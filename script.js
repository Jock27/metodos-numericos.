// ============================================
// DESAFÍO INTEGRADOR - CÁLCULO I
// JavaScript
// ============================================


// ============================================
// FUNCIÓN PARA MOSTRAR NÚMEROS
// ============================================

function numero(valor, decimales = 6) {

    return Number(valor).toFixed(decimales);

}


// ============================================
// EJERCICIO 1
// ERROR ABSOLUTO, RELATIVO Y PROPAGACIÓN
// ============================================

function ejercicio1() {

    // Obtener datos del HTML

    const xa = Number(document.getElementById("xa").value);
    const xv = Number(document.getElementById("xv").value);


    // Comprobar los datos

    if (isNaN(xa) || isNaN(xv)) {

        document.getElementById("resultado1").innerHTML = `
            <h3>Error</h3>
            <p>Por favor, introduce valores numéricos.</p>
        `;

        return;
    }


    if (xv === 0) {

        document.getElementById("resultado1").innerHTML = `
            <h3>Error</h3>
            <p>El valor de referencia no puede ser 0.</p>
        `;

        return;
    }


    // --------------------------------------------
    // A) ERROR ABSOLUTO
    // --------------------------------------------

    const Ea = Math.abs(xv - xa);


    // --------------------------------------------
    // B) ERROR RELATIVO PORCENTUAL
    // --------------------------------------------

    const Er = (Ea / Math.abs(xv)) * 100;


    // --------------------------------------------
    // C) PROPAGACIÓN DEL ERROR AL ÁREA
    // --------------------------------------------

    // Área:
    // A = x²

    const area = xv * xv;


    // Derivada:
    // A'(x) = 2x

    const derivadaArea = 2 * xv;


    // ΔA ≈ |A'(x)| Δx
    // Δx = Ea

    const deltaA = Math.abs(derivadaArea) * Ea;


    // --------------------------------------------
    // D) ERROR RELATIVO DEL ÁREA
    // --------------------------------------------

    const ErArea = (deltaA / Math.abs(area)) * 100;


    // --------------------------------------------
    // MOSTRAR RESULTADOS
    // --------------------------------------------

    document.getElementById("resultado1").innerHTML = `

        <h3>Resultado del ejercicio 1</h3>

        <p>
            <strong>a) Error absoluto</strong>
        </p>

        <div class="formula">
            E<sub>a</sub> =
            |x<sub>v</sub> − x<sub>a</sub>|
            =
            |${numero(xv)} − ${numero(xa)}|
            =
            <strong>${numero(Ea)} cm</strong>
        </div>


        <p>
            <strong>b) Error relativo porcentual</strong>
        </p>

        <div class="formula">
            E<sub>r</sub>(%) =
            (${numero(Ea)} / ${numero(Math.abs(xv))})
            × 100
            =
            <strong>${numero(Er)} %</strong>
        </div>


        <p>
            <strong>c) Error propagado al área</strong>
        </p>

        <p>
            Como A = x², entonces:
        </p>

        <div class="formula">
            A'(x) = 2x
        </div>

        <div class="formula">
            ΔA ≈ |A'(x)| Δx
        </div>

        <div class="formula">
            ΔA ≈
            |2(${numero(xv)})|
            (${numero(Ea)})
            =
            <strong>${numero(deltaA)} cm²</strong>
        </div>


        <p>
            <strong>d) Error relativo porcentual del área</strong>
        </p>

        <div class="formula">
            A = (${numero(xv)})²
            =
            ${numero(area)} cm²
        </div>

        <div class="formula">
            E<sub>r</sub>(A) =
            (${numero(deltaA)} / ${numero(area)})
            × 100
            =
            <strong>${numero(ErArea)} %</strong>
        </div>

    `;

}


// ============================================
// EJERCICIO 2
// SERIES DE TAYLOR Y RESIDUO DE LAGRANGE
// ============================================

function ejercicio2() {

    // Obtener x

    const x = Number(document.getElementById("valorX").value);


    // Comprobar dato

    if (isNaN(x)) {

        document.getElementById("resultado2").innerHTML = `
            <h3>Error</h3>
            <p>Por favor, introduce un valor numérico.</p>
        `;

        return;
    }


    // --------------------------------------------
    // VALOR REAL
    // --------------------------------------------

    const valorReal = Math.exp(x);


    // --------------------------------------------
    // TAYLOR GRADO 1
    // --------------------------------------------

    // P1(x) = 1 + x

    const P1 = 1 + x;


    // --------------------------------------------
    // TAYLOR GRADO 2
    // --------------------------------------------

    // P2(x) = 1 + x + x²/2

    const P2 = 1 + x + (x * x) / 2;


    // --------------------------------------------
    // ERROR ABSOLUTO P1
    // --------------------------------------------

    const errorP1 = Math.abs(valorReal - P1);


    // --------------------------------------------
    // ERROR RELATIVO P1
    // --------------------------------------------

    const relativoP1 =
        (errorP1 / Math.abs(valorReal)) * 100;


    // --------------------------------------------
    // ERROR ABSOLUTO P2
    // --------------------------------------------

    const errorP2 = Math.abs(valorReal - P2);


    // --------------------------------------------
    // ERROR RELATIVO P2
    // --------------------------------------------

    const relativoP2 =
        (errorP2 / Math.abs(valorReal)) * 100;


    // --------------------------------------------
    // RESIDUO DE LAGRANGE
    // --------------------------------------------

    /*
        R2(x) = f'''(ξ) / 3! × x³

        Para f(x) = e^x:

        f'''(ξ) = e^ξ

        Como ξ está entre 0 y x,
        para x positivo podemos acotar:

        e^ξ ≤ e^x
    */

    const cotaLagrange =
        Math.exp(x) * Math.pow(Math.abs(x), 3) / 6;


    // --------------------------------------------
    // MOSTRAR RESULTADOS
    // --------------------------------------------

    document.getElementById("resultado2").innerHTML = `

        <h3>Resultado del ejercicio 2</h3>


        <p>
            <strong>Función:</strong>
            f(x) = e<sup>x</sup>
        </p>


        <p>
            <strong>a) Polinomio de Taylor de grado 1</strong>
        </p>

        <div class="formula">
            P<sub>1</sub>(x) = 1 + x
        </div>


        <p>
            <strong>Polinomio de Taylor de grado 2</strong>
        </p>

        <div class="formula">
            P<sub>2</sub>(x)
            =
            1 + x + x<sup>2</sup>/2
        </div>


        <p>
            <strong>b) Aproximaciones para x = ${numero(x)}</strong>
        </p>

        <div class="formula">
            P<sub>1</sub>(${numero(x)})
            =
            <strong>${numero(P1)}</strong>
        </div>

        <div class="formula">
            P<sub>2</sub>(${numero(x)})
            =
            <strong>${numero(P2)}</strong>
        </div>


        <p>
            <strong>Valor real</strong>
        </p>

        <div class="formula">
            e<sup>${numero(x)}</sup>
            =
            <strong>${numero(valorReal)}</strong>
        </div>


        <p>
            <strong>c) Error de P₁</strong>
        </p>

        <div class="formula">
            Error absoluto =
            <strong>${numero(errorP1)}</strong>
        </div>

        <div class="formula">
            Error relativo =
            <strong>${numero(relativoP1)} %</strong>
        </div>


        <p>
            <strong>Error de P₂</strong>
        </p>

        <div class="formula">
            Error absoluto =
            <strong>${numero(errorP2)}</strong>
        </div>

        <div class="formula">
            Error relativo =
            <strong>${numero(relativoP2)} %</strong>
        </div>


        <p>
            <strong>d) Cota mediante el residuo de Lagrange</strong>
        </p>

        <div class="formula">
            |R<sub>2</sub>(x)|
            ≤
            e<sup>x</sup>|x|<sup>3</sup>/3!
        </div>

        <div class="formula">
            Cota superior =
            <strong>${numero(cotaLagrange)}</strong>
        </div>


        <p>
            La cota superior obtenida es mayor que el error absoluto
            real de P₂ (${numero(errorP2)}), por lo que cumple su función
            de establecer un límite superior para el error de truncamiento.
        </p>

    `;

}


// ============================================
// EJERCICIO 3
// SÍNTESIS INTEGRADORA
// ============================================

function ejercicio3() {

    // Obtener datos

    const L =
        Number(document.getElementById("longitud").value);

    const dL =
        Number(document.getElementById("errorLongitud").value);

    const T =
        Number(document.getElementById("periodo").value);

    const dT =
        Number(document.getElementById("errorPeriodo").value);


    // Comprobar datos

    if (
        isNaN(L) ||
        isNaN(dL) ||
        isNaN(T) ||
        isNaN(dT)
    ) {

        document.getElementById("resultado3").innerHTML = `
            <h3>Error</h3>
            <p>Todos los datos deben ser numéricos.</p>
        `;

        return;
    }


    if (T === 0) {

        document.getElementById("resultado3").innerHTML = `
            <h3>Error</h3>
            <p>El período T no puede ser 0.</p>
        `;

        return;
    }


    // ============================================
    // A) CÁLCULO DE g
    // ============================================

    /*
        g = 4π²L / T²
    */

    const g =
        (4 * Math.PI * Math.PI * L) /
        (T * T);


    // Valor real

    const gReal = 9.8;


    // ============================================
    // ERROR ABSOLUTO
    // ============================================

    const errorAbsoluto =
        Math.abs(gReal - g);


    // ============================================
    // ERROR RELATIVO PORCENTUAL
    // ============================================

    const errorRelativo =
        (errorAbsoluto / Math.abs(gReal)) * 100;


    // ============================================
    // B) DERIVADAS PARCIALES
    // ============================================

    /*
        ∂g/∂L = 4π² / T²
    */

    const derivadaL =
        (4 * Math.PI * Math.PI) /
        (T * T);


    /*
        ∂g/∂T = -8π²L / T³
    */

    const derivadaT =
        (-8 * Math.PI * Math.PI * L) /
        Math.pow(T, 3);


    // ============================================
    // C) PROPAGACIÓN DEL ERROR
    // ============================================

    /*
        Δg ≈
        |∂g/∂L| ΔL +
        |∂g/∂T| ΔT
    */

    const deltaG =
        Math.abs(derivadaL) * dL +
        Math.abs(derivadaT) * dT;


    // Error relativo propagado

    const relativoPropagado =
        (deltaG / Math.abs(g)) * 100;


    // ============================================
    // D) TAYLOR DE GRADO 1
    // ============================================

    /*
        g(T) = 4π²L/T²

        Alrededor de T0 = 2:

        P1(T) =
        g(2) + g'(2)(T - 2)
    */

    const T0 = 2;


    // g(2)

    const gT0 =
        (4 * Math.PI * Math.PI * L) /
        (T0 * T0);


    // g'(2)

    const derivadaT0 =
        (-8 * Math.PI * Math.PI * L) /
        Math.pow(T0, 3);


    // Polinomio de Taylor

    const taylor =
        gT0 +
        derivadaT0 * (T - T0);


    // Diferencia entre Taylor y cálculo directo

    const diferenciaTaylor =
        Math.abs(g - taylor);


    // ============================================
    // MOSTRAR RESULTADOS
    // ============================================

    document.getElementById("resultado3").innerHTML = `

        <h3>Resultado del ejercicio 3</h3>


        <p>
            <strong>a) Valor experimental de g</strong>
        </p>

        <div class="formula">
            g =
            4π<sup>2</sup>L / T<sup>2</sup>
            =
            <strong>${numero(g)} m/s²</strong>
        </div>


        <p>
            Comparación con
            g<sub>real</sub> = 9.8 m/s²
        </p>


        <div class="formula">
            Error absoluto =
            |${numero(gReal)} − ${numero(g)}|
            =
            <strong>${numero(errorAbsoluto)} m/s²</strong>
        </div>


        <div class="formula">
            Error relativo porcentual =
            <strong>${numero(errorRelativo)} %</strong>
        </div>


        <p>
            <strong>b) Derivadas parciales</strong>
        </p>


        <div class="formula">
            ∂g/∂L =
            4π<sup>2</sup>/T<sup>2</sup>
            =
            <strong>${numero(derivadaL)}</strong>
        </div>


        <div class="formula">
            ∂g/∂T =
            −8π<sup>2</sup>L/T<sup>3</sup>
            =
            <strong>${numero(derivadaT)}</strong>
        </div>


        <p>
            <strong>c) Propagación del error</strong>
        </p>


        <div class="formula">
            Δg ≈
            |∂g/∂L|ΔL +
            |∂g/∂T|ΔT
        </div>


        <div class="formula">
            Δg ≈
            <strong>${numero(deltaG)} m/s²</strong>
        </div>


        <div class="formula">
            Error relativo propagado =
            <strong>${numero(relativoPropagado)} %</strong>
        </div>


        <p>
            La incertidumbre propagada es mayor que el error absoluto
            observado. Por lo tanto, la discrepancia observada puede
            considerarse coherente con la incertidumbre experimental.
        </p>


        <p>
            <strong>d) Aproximación mediante Taylor</strong>
        </p>


        <div class="formula">
            T<sub>0</sub> = 2
        </div>


        <div class="formula">
            g(2) =
            <strong>${numero(gT0)} m/s²</strong>
        </div>


        <div class="formula">
            g'(2) =
            <strong>${numero(derivadaT0)}</strong>
        </div>


        <div class="formula">
            P<sub>1</sub>(T)
            =
            ${numero(gT0)}
            +
            (${numero(derivadaT0)})
            (T − 2)
        </div>


        <div class="formula">
            P<sub>1</sub>(${numero(T)})
            =
            <strong>${numero(taylor)} m/s²</strong>
        </div>


        <p>
            <strong>Comparación:</strong>
        </p>


        <div class="formula">
            Cálculo directo =
            ${numero(g)} m/s²
        </div>


        <div class="formula">
            Taylor =
            ${numero(taylor)} m/s²
        </div>


        <div class="formula">
            Diferencia =
            <strong>${numero(diferenciaTaylor)} m/s²</strong>
        </div>


        <p>
            La aproximación lineal de Taylor y la propagación del error
            de primer orden utilizan la misma idea matemática:
            aproximar los cambios mediante las derivadas.
        </p>

    `;

}
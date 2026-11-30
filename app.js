// JavaScript Document
function bienvenida() {
	let nombreCliente;
	let esValido = false;

	alert("Bienvenido a Aroma Andino Café");

	do {
		nombreCliente = prompt("Ingrese su nombre:");
		esValido = validarNombre(nombreCliente);

		if (esValido) {
			const continuar = confirm("Hola " + nombreCliente + ", ¿Desea hacer una cotización?");
			continuar ? catalogo(nombreCliente) : alert("Gracias por visitarnos. Regrese pronto");
		}
	} while (!esValido);
}
// Implementacion de validacion de nombre
function validarNombre(nombre) {
	if (nombre === null || nombre.trim() === "") {
		alert("Nombre inválido");
		return false;
	}
	return true;
}

// funcion catalogo
function catalogo(nombre) {
	const productos = [
		{ id: 1, nombre: "Café Espresso Americano", precio: 3.50 },
		{ id: 2, nombre: "Capuccino Vainilla Andina", precio: 4.25 },
		{ id: 3, nombre: "Bolsa Café Molido Premium (500g)", precio: 12.00 },
	];
	
	const carrito = [];

	let continuar = true;
	let cancelados = 0;

	do {
		const opcion = prompt(
			"CATÁLOGO DE PRODUCTOS\n\n" +
			"1. Café Espresso Americano - $3.50\n" +
			"2. Capuccino Vainilla Andina - $4.25\n" +
			"3. Bolsa Café Molido Premium (500g) - $12.00\n" +
			"4. Ver subtotal\n" +
			"5. Ver total a pagar\n" +
			"6. Finalizar cotización\n\n" +
			"Seleccione una opción (1-6):"
		);

		if (opcion === null) {
			cancelados++;
			if (cancelados >= 2) {
				continuar = false;
			} else {
				alert("Use la opción 6 para finalizar la cotización.");
			}
		} else {
			cancelados = 0;

			if (opcion.trim() === "6") {
				continuar = false;
			} else if (opcion.trim() === "4") {
				alert("Subtotal acumulado: $" + calcularCotizacion(carrito).subtotal.toFixed(2));
			} else if (opcion.trim() === "5") {
				alert("Total a pagar: $" + calcularCotizacion(carrito).total.toFixed(2));
			} else if (["1", "2", "3"].includes(opcion.trim())) {
				const cantidad = Number(prompt("¿Cuántas unidades desea?"));

				if (Number.isInteger(cantidad) && cantidad > 0) {
					carrito.push({ producto: productos[Number(opcion.trim()) - 1], cantidad });
				} else {
					alert("Cantidad inválida. Ingrese un entero mayor a 0.");
				}
			} else {
				alert("Opción inválida. Seleccione 1, 2, 3, 4, 5 o 6.");
			}
		}
	} while (continuar);

	if (carrito.length > 0) {
		mostrarCotizacion(nombre, carrito);
	}
}

function calcularCotizacion(carrito) {
	let subtotal = 0;
	let unidades = 0;

	carrito.forEach(function (item) {
		subtotal += item.producto.precio * item.cantidad;
		unidades += item.cantidad;
	});

	/* 1 a 2 unidades: precio base | 3 o más: 15% de descuento */
	const descuento = unidades >= 3 ? subtotal * 0.15 : 0;

	return { subtotal: subtotal, descuento: descuento, total: subtotal - descuento };
}

function mostrarCotizacion(nombre, carrito) {
	const importes = calcularCotizacion(carrito);
	let detalle = "Cotización para " + nombre + "\n\n";

	carrito.forEach(function (item) {
		detalle += item.cantidad + " x " + item.producto.nombre + " - $" + (item.producto.precio * item.cantidad).toFixed(2) + "\n";
	});

	detalle += "\nSubtotal: $" + importes.subtotal.toFixed(2);
	detalle += "\nDescuento: $" + importes.descuento.toFixed(2);
	detalle += "\nTotal a pagar: $" + importes.total.toFixed(2);

	alert(detalle);
	console.log(detalle);
}

bienvenida();

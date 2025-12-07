(function () {
  'use strict';

  angular
    .module('slotMachineApp', [])
    .controller('SlotController', ['$timeout', SlotController]);

  function SlotController($timeout) {
    var vm = this;

    // Símbolos disponibles (ajusta las rutas a tus imágenes)
    vm.symbols = [
      { name: 'Cereza',  img: 'img/cereza.jpg'  },
      { name: 'Limón',   img: 'img/limon.jpg'   },
      { name: 'Campana', img: 'img/campana.jpg' },
      { name: 'Siete',img: 'img/siete.jpg'},
    ];

    // Estado inicial de los carretes
    vm.reels = [
      vm.symbols[0],
      vm.symbols[1],
      vm.symbols[2]
    ];

    // Estadísticas
    vm.stats = {
      win: 0,     // 3 iguales
      almost: 0,  // 2 iguales
      lose: 0     // todas diferentes
    };

    vm.lastResult = '';    // Texto del resultado
    vm.resultClass = '';   // Clase CSS (win, almost, lose)
    vm.isSpinning = false; // Para deshabilitar el botón mientras "gira"
    vm.reelRotations = [0, 0, 0]; // Rotaciones (en px) para cada carrete

    // Función para girar
    vm.spin = function () {
      vm.isSpinning = true;
      vm.lastResult = '';
      vm.resultClass = '';

      var symbolHeight = 150; // Actualizado a 150px
      var selectedSymbols = [];
      var totalSymbols = 4;

      for (var i = 0; i < 3; i++) {
        // Elegir símbolo aleatorio
        var finalPosition = Math.floor(Math.random() * totalSymbols);
        selectedSymbols.push(vm.symbols[finalPosition]);
      }

      // Actualizar inmediatamente para que esté listo cuando termine la animación
      vm.reels = selectedSymbols;

      // Retraso para coincidir con la animación más larga (2.5s del tercer carrete)
      $timeout(function () {
        evaluateResult();
        vm.isSpinning = false;
      }, 2600);
    };

    // Evalúa el resultado del giro
    function evaluateResult() {
      var a = vm.reels[0].name;
      var b = vm.reels[1].name;
      var c = vm.reels[2].name;

      if (a === b && b === c) {
        // 3 iguales → GANASTE
        vm.lastResult = 'GANASTE';
        vm.resultClass = 'win';
        vm.stats.win++;
      } else if (a === b || a === c || b === c) {
        // 2 iguales → CASI
        vm.lastResult = 'CASI';
        vm.resultClass = 'almost';
        vm.stats.almost++;
      } else {
        // Todas diferentes → PERDISTE
        vm.lastResult = 'PERDISTE';
        vm.resultClass = 'lose';
        vm.stats.lose++;
      }
    }
  }
})();

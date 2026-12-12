var keys = {

    bind: function() {

        // TECLADO DO COMPUTADOR
        $(document).on('keydown', function(event) {
            return keys.handler(event, true);
        });

        $(document).on('keyup', function(event) {
            return keys.handler(event, false);
        });

        // BOTÕES DO CELULAR
        keys.bindButton('#btnLeft', 'left');
        keys.bindButton('#btnRight', 'right');
        keys.bindButton('#btnJump', 'up');
    },

    // CONFIGURAR BOTÕES DE TOQUE
    bindButton: function(selector, key) {

        $(selector).on('pointerdown', function(event) {
            event.preventDefault();
            keys[key] = true;
            this.setPointerCapture(event.originalEvent.pointerId);
        });

        $(selector).on('pointerup pointercancel pointerleave', function(event) {
            event.preventDefault();
            keys[key] = false;
        });
    },

    reset: function() {
        keys.left = false;
        keys.right = false;
        keys.accelerate = false;
        keys.up = false;
        keys.down = false;
    },

    unbind: function() {
        $(document).off('keydown');
        $(document).off('keyup');

        $('#btnLeft, #btnRight, #btnJump').off();
    },

    // CONFIGURAÇÃO DO TECLADO
    handler: function(event, status) {

        switch (event.keyCode) {

            case 57392:
            case 17:
            case 65:
                keys.accelerate = status;
                break;

            case 40:
                keys.down = status;
                break;

            case 39:
                keys.right = status;
                break;

            case 37:
                keys.left = status;
                break;

            case 38: // SETA PARA CIMA
            case 32: // BARRA DE ESPAÇO
                keys.up = status;
                break;

            default:
                return true;
        }

        event.preventDefault();
        return false;
    },

    accelerate: false,
    left: false,
    up: false,
    right: false,
    down: false
};

// INICIAR CONTROLES
keys.bind();
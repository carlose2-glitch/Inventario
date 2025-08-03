# Practica de inventarios de productos: Crear usuarios y productos pero solo el Usuario tipo admin puede crear o borrar un producto

# Instalacion

1. Clonar proyecto
2. Instalar dependencias:

```
npm install
```

3. Clonar el archivo `.env.template` y renombrar a `.env`
4. Cambiar las variables de entorno
5. Levantar la base de datos

```
docker compose up -d
```

6. Correr migraciones:

```
node ace migration:run
```

7. Levantar:

```
npm run dev
```
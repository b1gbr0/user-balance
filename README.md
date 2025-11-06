# Тестовое задание

## Описание проекта

Необходимо сделать небольшой web server

Обязательно:
postgres

Не обязательно, но будет плюсом:
любые дополнения вроде кеширования, валидации и др.

Endpoint :
есть табличка users с полями id и balance, там есть один юзер с id = 1
вторая табличка с историей изменения платежа (user_id, action, amount, ts)

Нужно реализовать списание баланса пользователя

Пример: юзер покупает предмет на сайте за $100
пересчет баланса по истории после каждой операции в поле balance

Базу можно не поднимать, просто показать код как это может работать, решение нужно залить на git

Популярные вопросы - делать на typescript, nest - можно, даже нужно

---

## Доступные  API

- Проверка баланса пользователя GET /users/:id/balance

```bash
curl http://localhost:3000/users/1/balance

```

- Покупка POST /users/:id/purchase

```bash
curl -X POST http://localhost:3000/users/1/purchase -H "Content-Type: application/json" -d '{"amount":100}'

```

---

## Локальный запуск для разработки

```bash
cp .env.sample .env
docker-compose --env-file .env up --build
yarn install
yarn start:dev

```

После запуска:

- API доступен на порту из .env (например, 3000)
- Запущен Postgres, в базе создан пользователь с id = 1 и балансом = 1000

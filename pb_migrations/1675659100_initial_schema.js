// pb_migrations/1675659100_initial_schema.js
migrate((db) => {
  // Создаем коллекцию orders
  const ordersCollection = new Collection({
    "id": "orders",
    "name": "orders",
    "type": "base",
    "system": false,
    "schema": [
      {
        "id": "order_number",
        "name": "order_number",
        "type": "text",
        "required": true,
        "unique": true
      },
      {
        "id": "client_name",
        "name": "client_name",
        "type": "text",
        "required": true
      },
      {
        "id": "container_count",
        "name": "container_count",
        "type": "number",
        "required": true
      },
      {
        "id": "goods_type",
        "name": "goods_type",
        "type": "text"
      },
      {
        "id": "route",
        "name": "route",
        "type": "text"
      },
      {
        "id": "transit_port",
        "name": "transit_port",
        "type": "text"
      },
      {
        "id": "document_number",
        "name": "document_number",
        "type": "text"
      },
      {
        "id": "chinese_transport_company",
        "name": "chinese_transport_company",
        "type": "text"
      },
      {
        "id": "iranian_transport_company",
        "name": "iranian_transport_company",
        "type": "text"
      },
      {
        "id": "status",
        "name": "status",
        "type": "text",
        "required": true,
        "defaultValue": "New"
      },
      {
        "id": "status_color",
        "name": "status_color",
        "type": "text",
        "defaultValue": "#FFFFFF"
      },
      {
        "id": "creation_date",
        "name": "creation_date",
        "type": "date"
      },
      {
        "id": "tkm_date",
        "name": "tkm_date",
        "type": "date"
      },
      {
        "id": "arrival_notice_date",
        "name": "arrival_notice_date",
        "type": "date"
      },
      {
        "id": "has_loading_photo",
        "name": "has_loading_photo",
        "type": "bool",
        "defaultValue": false
      },
      {
        "id": "has_local_charges",
        "name": "has_local_charges",
        "type": "bool",
        "defaultValue": false
      },
      {
        "id": "has_tex",
        "name": "has_tex",
        "type": "bool",
        "defaultValue": false
      },
      {
        "id": "notes",
        "name": "notes",
        "type": "text"
      },
      {
        "id": "additional_info",
        "name": "additional_info",
        "type": "text"
      },
      {
        "id": "eta_date",
        "name": "eta_date",
        "type": "date"
      },
      {
        "id": "last_sync_time",
        "name": "last_sync_time",
        "type": "date"
      },
      {
        "id": "loading_date",
        "name": "loading_date",
        "type": "date"
      },
      {
        "id": "departure_date",
        "name": "departure_date",
        "type": "date"
      },
      {
        "id": "arrival_iran_date",
        "name": "arrival_iran_date",
        "type": "date"
      },
      {
        "id": "truck_loading_date",
        "name": "truck_loading_date",
        "type": "date"
      },
      {
        "id": "arrival_turkmenistan_date",
        "name": "arrival_turkmenistan_date",
        "type": "date"
      },
      {
        "id": "client_receiving_date",
        "name": "client_receiving_date",
        "type": "date"
      },
      {
        "id": "containers",
        "name": "containers",
        "type": "json",
        "defaultValue": "[]"
      },
      {
        "id": "tasks",
        "name": "tasks",
        "type": "json",
        "defaultValue": "[]"
      }
    ],
    "listRule": "",
    "viewRule": "",
    "createRule": "",
    "updateRule": "",
    "deleteRule": "",
    "options": {}
  });

  // Создаем коллекцию drivers
  const driversCollection = new Collection({
    "id": "drivers",
    "name": "drivers",
    "type": "base",
    "system": false,
    "schema": [
      {
        "id": "first_name",
        "name": "first_name",
        "type": "text",
        "required": true
      },
      {
        "id": "last_name",
        "name": "last_name",
        "type": "text",
        "required": true
      },
      {
        "id": "company",
        "name": "company",
        "type": "text"
      },
      {
        "id": "truck_number",
        "name": "truck_number",
        "type": "text"
      },
      {
        "id": "iran_phone",
        "name": "iran_phone",
        "type": "text"
      },
      {
        "id": "turkmenistan_phone",
        "name": "turkmenistan_phone",
        "type": "text"
      },
      {
        "id": "order_number",
        "name": "order_number",
        "type": "text"
      },
      {
        "id": "container_number",
        "name": "container_number",
        "type": "text"
      },
      {
        "id": "last_trip_date",
        "name": "last_trip_date",
        "type": "date"
      }
    ],
    "listRule": "",
    "viewRule": "",
    "createRule": "",
    "updateRule": "",
    "deleteRule": "",
    "options": {}
  });

  // Создаем коллекцию sync_logs для отслеживания синхронизации
  const syncLogsCollection = new Collection({
    "id": "sync_logs",
    "name": "sync_logs",
    "type": "base",
    "system": false,
    "schema": [
      {
        "id": "operation",
        "name": "operation",
        "type": "text",
        "required": true
      },
      {
        "id": "entity_type",
        "name": "entity_type",
        "type": "text",
        "required": true
      },
      {
        "id": "entity_id",
        "name": "entity_id",
        "type": "text",
        "required": true
      },
      {
        "id": "timestamp",
        "name": "timestamp",
        "type": "date",
        "required": true
      },
      {
        "id": "success",
        "name": "success",
        "type": "bool",
        "required": true,
        "defaultValue": true
      },
      {
        "id": "error_message",
        "name": "error_message",
        "type": "text"
      }
    ],
    "listRule": "",
    "viewRule": "",
    "createRule": "",
    "updateRule": "",
    "deleteRule": "",
    "options": {}
  });

  // Сохраняем коллекции в базу данных
  return dao.saveCollections([
    ordersCollection,
    driversCollection,
    syncLogsCollection
  ]);
}, (db) => {
  // Откат миграции (удаляем коллекции)
  const dao = new Dao(db);
  
  const ordersCollection = dao.findCollectionByNameOrId("orders");
  const driversCollection = dao.findCollectionByNameOrId("drivers");
  const syncLogsCollection = dao.findCollectionByNameOrId("sync_logs");
  
  return dao.deleteCollections([
    ordersCollection,
    driversCollection,
    syncLogsCollection
  ]);
});
import { Page, Route } from "@playwright/test";

import { createTestDiary, createTestNote } from "./test-data";

/**
 * Настройка моков для API запросов
 * Перехватывает запросы к бекенду и возвращает тестовые данные
 */
export async function setupApiMocks(page: Page) {
  // Мокируем GraphQL запросы
  await page.route("**/graphql", async (route: Route) => {
    const request = route.request();
    const postData = request.postDataJSON();

    if (!postData) {
      await route.continue();
      return;
    }

    // Определяем тип запроса по query в теле запроса
    const query = postData?.query || "";

    // Мок для получения пользователя
    if (query.includes("userByToken") || query.includes("me")) {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            me: {
              id: "test-user-id",
              username: "test-user",
              email: "test@example.com",
            },
          },
        }),
      });
      return;
    }

    // Мок для получения списка дневников
    if (query.includes("diaries_connection") || query.includes("diaries")) {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            diaries_connection: {
              nodes: [],
              pageInfo: {
                hasNextPage: false,
                hasPreviousPage: false,
              },
            },
          },
        }),
      });
      return;
    }

    // Мок для получения дневника по ID
    if (query.includes("diary") && postData?.variables?.documentId) {
      const diary = createTestDiary({
        id: postData.variables.documentId || "test-diary-id",
      });
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            diary: {
              documentId: diary.id,
              title: diary.title,
              description: diary.description,
              startedAt: diary.startedAt,
              plants: [],
              bloomLamps: [],
              vegetationLamps: [],
              substrates: [],
              roomType: diary.roomType,
              wateringType: diary.wateringType,
            },
          },
        }),
      });
      return;
    }

    // Мок для создания дневника
    if (query.includes("createDiary")) {
      const diary = createTestDiary({
        title: postData.variables.data.title || "Новый дневник",
        description: postData.variables.data.description || "",
      });
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            createDiary: {
              documentId: diary.id,
              title: diary.title,
              description: diary.description,
              plants: postData.variables.data.plants || [],
              bloomLamps: postData.variables.data.bloomLamps || [],
              vegetationLamps: postData.variables.data.vegetationLamps || [],
              substrates: postData.variables.data.substrates || [],
              roomType: postData.variables.data.roomType || null,
              wateringType: postData.variables.data.wateringType || null,
              startedAt: null,
            },
          },
        }),
      });
      return;
    }

    // Мок для создания растения
    if (query.includes("createPlant")) {
      const plantId = "test-plant-id";
      const productId = postData.variables?.data?.product || "test-product-id";
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            createPlant: {
              documentId: plantId,
              title: postData.variables.data.title || "Тестовое растение",
              startedAt: postData.variables.data.startedAt || null,
              potType: postData.variables.data.potType || null,
              potSize: postData.variables.data.potSize || null,
              period: postData.variables.data.period || null,
              periodDays: postData.variables.data.periodDays || null,
              product: {
                documentId: productId,
                name: "Тестовый продукт",
                category: "seed",
                avatar: {
                  url: "https://example.com/product.png",
                },
                brand: {
                  documentId: "test-brand-id",
                  name: "Тестовый бренд",
                  avatar: {
                    url: "https://example.com/brand.png",
                  },
                  category: "breader",
                },
              },
            },
          },
        }),
      });
      return;
    }

    // Мок для получения заметок
    if (query.includes("notes_connection") || query.includes("notes")) {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            notes_connection: {
              nodes: [],
              pageInfo: {
                hasNextPage: false,
                hasPreviousPage: false,
              },
            },
          },
        }),
      });
      return;
    }

    // Мок для получения заметки по ID
    if (query.includes("note") && postData?.variables?.documentId) {
      const note = createTestNote({
        id: postData.variables.documentId || "test-note-id",
      });
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            note: {
              documentId: note.id,
              title: note.title,
              description: note.description,
              createdAt: note.createdAt,
              dayOrder: note.dayOrder,
              weekOrder: note.weekOrder,
              period: note.period,
              height: note.height,
              temperature: note.temperature,
              humidity: note.humidity,
              lightSchedule: note.lightSchedule,
              watering: [],
              tags: note.tags,
            },
          },
        }),
      });
      return;
    }

    // Мок для создания заметки
    if (query.includes("createNote")) {
      const note = createTestNote({
        title: postData.variables.data.title || "Новая заметка",
        description: postData.variables.data.description || "",
      });
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            createNote: {
              documentId: note.id,
              title: note.title,
              description: note.description,
              createdAt: postData.variables.data.createdAt || new Date().toISOString(),
              dayOrder: parseInt(postData.variables.data.dayOrder || "1"),
              weekOrder: parseInt(postData.variables.data.weekOrder || "1"),
              period: postData.variables.data.period || null,
              height: postData.variables.data.height || null,
              temperature: postData.variables.data.temperature || null,
              humidity: postData.variables.data.humidity || null,
              lightSchedule: postData.variables.data.lightSchedule || null,
              watering: [],
              tags: postData.variables.data.tags || [],
            },
          },
        }),
      });
      return;
    }

    // Мок для обновления заметки
    if (query.includes("updateNote")) {
      const note = createTestNote({
        id: postData.variables.documentId || "test-note-id",
        title: postData.variables.data.title || "Обновленная заметка",
        description: postData.variables.data.description || "",
      });
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            updateNote: {
              documentId: note.id,
              title: note.title,
              description: note.description,
              createdAt: postData.variables.data.createdAt || new Date().toISOString(),
              dayOrder: parseInt(postData.variables.data.dayOrder || "1"),
              weekOrder: parseInt(postData.variables.data.weekOrder || "1"),
              period: postData.variables.data.period || null,
              height: postData.variables.data.height || null,
              temperature: postData.variables.data.temperature || null,
              humidity: postData.variables.data.humidity || null,
              lightSchedule: postData.variables.data.lightSchedule || null,
              watering: [],
              tags: postData.variables.data.tags || [],
            },
          },
        }),
      });
      return;
    }

    // Мок для обновления дневника
    if (query.includes("updateDiary")) {
      const diary = createTestDiary({
        id: postData.variables.documentId || "test-diary-id",
        title: postData.variables.data.title || "Обновленный дневник",
        description: postData.variables.data.description || "",
      });
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            updateDiary: {
              documentId: diary.id,
              title: diary.title,
              description: diary.description,
              plants: postData.variables.data.plants || [],
              bloomLamps: postData.variables.data.bloomLamps || [],
              vegetationLamps: postData.variables.data.vegetationLamps || [],
              substrates: postData.variables.data.substrates || [],
              roomType: postData.variables.data.roomType || null,
              wateringType: postData.variables.data.wateringType || null,
              startedAt: postData.variables.data.startedAt || null,
            },
          },
        }),
      });
      return;
    }

    // По умолчанию - пропускаем запрос
    await route.continue();
  });

  // Мокируем REST API запросы (если есть)
  await page.route("**/api/**", async (route: Route) => {
    const request = route.request();
    const url = request.url();

    // Мок для авторизации
    if (url.includes("/auth/") || url.includes("/auth")) {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          accessToken: "test-access-token",
          refreshToken: "test-refresh-token",
          user: {
            id: "test-user-id",
            username: "test-user",
            email: "test@example.com",
          },
        }),
      });
      return;
    }

    // По умолчанию - пропускаем запрос
    await route.continue();
  });
}

/**
 * Настройка моков для списка дневников с пагинацией
 */
export async function setupDiariesListMocks(
  page: Page,
  diaries: Array<{ id: string; title: string; description: string }>,
  pageSize: number = 5,
  currentPage: number = 1
) {
  await page.route("**/graphql", async (route: Route) => {
    const request = route.request();
    const postData = request.postDataJSON();
    const query = postData?.query || "";

    if (query.includes("diaries_connection")) {
      const startIndex = (currentPage - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const paginatedDiaries = diaries.slice(startIndex, endIndex);

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            diaries_connection: {
              nodes: paginatedDiaries.map(diary => ({
                documentId: diary.id,
                title: diary.title,
                description: diary.description,
                createdAt: new Date().toISOString(),
                poster: { url: "https://example.com/poster.jpg" },
                plants: [],
              })),
              pageInfo: {
                hasNextPage: endIndex < diaries.length,
                hasPreviousPage: currentPage > 1,
              },
            },
          },
        }),
      });
      return;
    }

    await route.continue();
  });
}

/**
 * Настройка моков для списка заметок с пагинацией
 */
export async function setupNotesListMocks(
  page: Page,
  notes: Array<{ id: string; title: string; dayOrder: number; weekOrder: number }>,
  diaryId: string,
  pageSize: number = 10,
  currentPage: number = 1
) {
  await page.route("**/graphql", async (route: Route) => {
    const request = route.request();
    const postData = request.postDataJSON();
    const query = postData?.query || "";

    if (query.includes("notes_connection")) {
      const startIndex = (currentPage - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const paginatedNotes = notes.slice(startIndex, endIndex);

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            notes_connection: {
              nodes: paginatedNotes.map(note => ({
                documentId: note.id,
                title: note.title,
                description: "",
                createdAt: new Date().toISOString(),
                dayOrder: note.dayOrder,
                weekOrder: note.weekOrder,
                period: "vega",
                diary: { documentId: diaryId },
                watering: [],
                tags: [],
              })),
              pageInfo: {
                hasNextPage: endIndex < notes.length,
                hasPreviousPage: currentPage > 1,
              },
            },
          },
        }),
      });
      return;
    }

    await route.continue();
  });
}


























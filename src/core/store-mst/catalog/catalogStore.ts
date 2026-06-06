import { cast, flow, getRoot, types } from "mobx-state-tree";
import type { Instance } from "mobx-state-tree";

import { TAXONOMY_SCOPE_CROP } from "@growing/contracts";

import type { EBrandCategory, EProductCategory } from "@/core/enums";
import type { IBrand, ITaxonomyTag, IProduct, ITag } from "@/interfaces";

import {
  mapNestBrand,
  mapNestTaxonomyTags,
  mapNestProduct,
  mapNestTags,
} from "./catalogMappers";
import {
  BRANDS_PAGE_QUERY,
  PRODUCTS_PAGE_QUERY,
  TAGS_LIST_QUERY,
  type TMstBrandsPageQuery,
  type TMstProductsPageQuery,
  type TMstTagsListQuery,
} from "./catalogQueries";
import {
  TAXONOMY_TAGS_LIST_QUERY,
  type TMstTaxonomyTagsListQuery,
} from "./taxonomyTagsQueries";
import type { TTagCategory } from "./catalogTypes";

const PAGE_SIZE = 30;
const TAGS_FETCH_LIMIT = 200;

type TGqlQueryRoot = {
  query: <T>(query: string, variables?: Record<string, unknown>) => Promise<T>;
};

const TagsCategoryUiModel = types.model("TagsCategoryUi", {
  isLoading: types.optional(types.boolean, false),
  isLoaded: types.optional(types.boolean, false),
  error: types.maybeNull(types.string),
});

const CatalogListUiModel = types.model("CatalogListUi", {
  query: types.optional(types.string, ""),
  category: types.optional(types.string, ""),
  brandId: types.optional(types.string, ""),
  page: types.optional(types.number, 1),
  total: types.optional(types.number, 0),
  isLoading: types.optional(types.boolean, false),
  isLoaded: types.optional(types.boolean, false),
  error: types.maybeNull(types.string),
});

function getStore(self: unknown): TGqlQueryRoot {
  return getRoot(self) as TGqlQueryRoot;
}

function brandsRequestKey(query: string, category: string) {
  return `${query}::${category}`;
}

function productsRequestKey(query: string, category: string, brandId: string) {
  return `${query}::${category}::${brandId}`;
}

export const CatalogStore = types
  .model("CatalogStore", {
    tagsAll: types.array(types.frozen<ITag>()),
    tagsAllUi: types.optional(TagsCategoryUiModel, {}),
    tagsByCategory: types.map(types.array(types.frozen<ITag>())),
    tagsCategoryUi: types.map(TagsCategoryUiModel),
    brandsItems: types.array(types.frozen<IBrand>()),
    brandsUi: types.optional(CatalogListUiModel, {}),
    productsItems: types.array(types.frozen<IProduct>()),
    productsUi: types.optional(CatalogListUiModel, {}),
    taxonomyTagsItems: types.array(types.frozen<ITaxonomyTag>()),
    taxonomyTagsUi: types.optional(TagsCategoryUiModel, {}),
  })
  .views(self => ({
    tagsForCategory(category: TTagCategory): ITag[] {
      return (self.tagsByCategory.get(category) as ITag[] | undefined) ?? [];
    },
    tagsCategoryState(category: TTagCategory) {
      return self.tagsCategoryUi.get(category);
    },
    get isBrandsLastPage() {
      const pageCount = Math.max(1, Math.ceil(self.brandsUi.total / PAGE_SIZE));
      return self.brandsUi.page >= pageCount;
    },
    get isProductsLastPage() {
      const pageCount = Math.max(1, Math.ceil(self.productsUi.total / PAGE_SIZE));
      return self.productsUi.page >= pageCount;
    },
  }))
  .actions(self => {
    const ensureTagsCategoryUi = (category: TTagCategory) => {
      if (!self.tagsCategoryUi.has(category)) {
        self.tagsCategoryUi.set(category, TagsCategoryUiModel.create({}));
      }
      return self.tagsCategoryUi.get(category)!;
    };

    return {
      fetchTags: flow(function* fetchTags(): Generator<Promise<TMstTagsListQuery>, void, TMstTagsListQuery> {
        self.tagsAllUi.isLoading = true;
        self.tagsAllUi.error = null;

        try {
          const store = getStore(self);
          const result = yield store.query<TMstTagsListQuery>(TAGS_LIST_QUERY, {
            limit: TAGS_FETCH_LIMIT,
            offset: 0,
          });
          self.tagsAll = cast(mapNestTags(result));
          self.tagsAllUi.isLoaded = true;
        } catch (error) {
          self.tagsAllUi.error = error instanceof Error ? error.message : String(error);
          self.tagsAllUi.isLoaded = false;
        } finally {
          self.tagsAllUi.isLoading = false;
        }
      }),

      fetchTagsByCategory: flow(function* fetchTagsByCategory(
        category: TTagCategory,
      ): Generator<Promise<TMstTagsListQuery>, void, TMstTagsListQuery> {
        const ui = ensureTagsCategoryUi(category);
        ui.isLoading = true;
        ui.error = null;

        try {
          const store = getStore(self);
          const result = yield store.query<TMstTagsListQuery>(TAGS_LIST_QUERY, {
            limit: TAGS_FETCH_LIMIT,
            offset: 0,
            category,
          });
          self.tagsByCategory.set(category, cast(mapNestTags(result)));
          ui.isLoaded = true;
        } catch (error) {
          ui.error = error instanceof Error ? error.message : String(error);
          ui.isLoaded = false;
        } finally {
          ui.isLoading = false;
        }
      }),

      fetchBrandsPage: flow(function* fetchBrandsPage(
        queryArg: string,
        category: EBrandCategory,
        page = 1,
      ): Generator<Promise<TMstBrandsPageQuery>, void, TMstBrandsPageQuery> {
        const requestKey = brandsRequestKey(queryArg, category);
        const currentKey = brandsRequestKey(self.brandsUi.query, self.brandsUi.category);
        const append = page > 1 && requestKey === currentKey;

        if (!append) {
          self.brandsItems = cast([]);
          self.brandsUi.page = page;
        }

        self.brandsUi.query = queryArg;
        self.brandsUi.category = category;
        self.brandsUi.isLoading = true;
        self.brandsUi.error = null;

        try {
          const store = getStore(self);
          const offset = (page - 1) * PAGE_SIZE;
          const result = yield store.query<TMstBrandsPageQuery>(BRANDS_PAGE_QUERY, {
            limit: PAGE_SIZE,
            offset,
            query: queryArg || null,
            category: category || null,
          });
          const items = (result?.brands?.items ?? []).map(mapNestBrand);
          self.brandsUi.total = result?.brands?.total ?? items.length;
          self.brandsUi.page = page;
          self.brandsItems = cast(append ? [...(self.brandsItems as IBrand[]), ...items] : items);
          self.brandsUi.isLoaded = true;
        } catch (error) {
          self.brandsUi.error = error instanceof Error ? error.message : String(error);
          self.brandsUi.isLoaded = false;
        } finally {
          self.brandsUi.isLoading = false;
        }
      }),

      fetchTaxonomyTags: flow(function* fetchTaxonomyTags(): Generator<
        Promise<TMstTaxonomyTagsListQuery>,
        void,
        TMstTaxonomyTagsListQuery
      > {
        self.taxonomyTagsUi.isLoading = true;
        self.taxonomyTagsUi.error = null;

        try {
          const store = getStore(self);
          const result = yield store.query<TMstTaxonomyTagsListQuery>(TAXONOMY_TAGS_LIST_QUERY, {
            scopeKey: TAXONOMY_SCOPE_CROP,
            limit: 500,
            status: "ACTIVE",
          });
          self.taxonomyTagsItems = cast(mapNestTaxonomyTags(result));
          self.taxonomyTagsUi.isLoaded = true;
        } catch (error) {
          self.taxonomyTagsUi.error = error instanceof Error ? error.message : String(error);
          self.taxonomyTagsUi.isLoaded = false;
        } finally {
          self.taxonomyTagsUi.isLoading = false;
        }
      }),

      fetchProductsPage: flow(function* fetchProductsPage(
        queryArg: string,
        category: EProductCategory,
        brandId: string,
        page = 1,
      ): Generator<Promise<TMstProductsPageQuery>, void, TMstProductsPageQuery> {
        const requestKey = productsRequestKey(queryArg, category, brandId);
        const currentKey = productsRequestKey(
          self.productsUi.query,
          self.productsUi.category,
          self.productsUi.brandId,
        );
        const append = page > 1 && requestKey === currentKey;

        if (!append) {
          self.productsItems = cast([]);
          self.productsUi.page = page;
        }

        self.productsUi.query = queryArg;
        self.productsUi.category = category;
        self.productsUi.brandId = brandId;
        self.productsUi.isLoading = true;
        self.productsUi.error = null;

        try {
          const store = getStore(self);
          const offset = (page - 1) * PAGE_SIZE;
          const result = yield store.query<TMstProductsPageQuery>(PRODUCTS_PAGE_QUERY, {
            limit: PAGE_SIZE,
            offset,
            query: queryArg || null,
            category: category || null,
            brandId: brandId || null,
          });
          const items = (result?.products?.items ?? []).map(mapNestProduct);
          self.productsUi.total = result?.products?.total ?? items.length;
          self.productsUi.page = page;
          self.productsItems = cast(
            append ? [...(self.productsItems as IProduct[]), ...items] : items,
          );
          self.productsUi.isLoaded = true;
        } catch (error) {
          self.productsUi.error = error instanceof Error ? error.message : String(error);
          self.productsUi.isLoaded = false;
        } finally {
          self.productsUi.isLoading = false;
        }
      }),
    };
  });

export type TCatalogStore = Instance<typeof CatalogStore>;

import React, { useState, useCallback } from "react";

import { SearchOutlined } from "@ant-design/icons";
import { Empty, Alert, Spin, List, Typography } from "antd";

import { Input } from "@/molecules";

import styles from "./SearchPage.module.scss";

const { Text } = Typography;

interface SearchResult {
  id: string;
  title: string;
  description?: string;
}

type SearchState = "idle" | "loading" | "success" | "error" | "empty";

export const SearchPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchState, setSearchState] = useState<SearchState>("idle");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchState("idle");
      setResults([]);
      return;
    }

    setSearchState("loading");
    setError(null);

    try {
      // TODO: Заменить на реальный API вызов
      // Пример: const response = await searchApi.search(query);
      
      // Имитация задержки API
      await new Promise(resolve => setTimeout(resolve, 500));

      // Заглушка для демонстрации
      // В реальном приложении здесь будет вызов API
      const mockResults: SearchResult[] = [];
      
      if (mockResults.length === 0) {
        setSearchState("empty");
      } else {
        setSearchState("success");
        setResults(mockResults);
      }
    } catch (err) {
      setSearchState("error");
      setError(err instanceof Error ? err.message : "Произошла ошибка при поиске");
    }
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setSearchQuery(value);
      handleSearch(value);
    },
    [handleSearch]
  );

  const renderContent = () => {
    switch (searchState) {
      case "idle":
        return (
          <div className={styles.placeholder}>
            <SearchOutlined className={styles.placeholderIcon} />
            <Text type="secondary" className={styles.placeholderText}>
              Введите запрос для поиска
            </Text>
          </div>
        );

      case "loading":
        return (
          <div className={styles.loadingWrapper}>
            <Spin size="large" />
            <Text type="secondary" className={styles.loadingText}>
              Поиск...
            </Text>
          </div>
        );

      case "error":
        return (
          <div className={styles.errorWrapper}>
            <Alert
              message="Ошибка поиска"
              description={error || "Произошла ошибка при выполнении поиска"}
              type="error"
              showIcon
            />
          </div>
        );

      case "empty":
        return (
          <div className={styles.emptyWrapper}>
            <Empty
              description={
                <Text type="secondary">По запросу "{searchQuery}" ничего не найдено</Text>
              }
            />
          </div>
        );

      case "success":
        return (
          <div className={styles.resultsWrapper}>
            <List
              dataSource={results}
              renderItem={item => (
                <List.Item>
                  <List.Item.Meta
                    title={item.title}
                    description={item.description}
                  />
                </List.Item>
              )}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.searchPage}>
      <div className={styles.searchInputWrapper}>
        <Input
          size="large"
          placeholder="Поиск..."
          prefix={<SearchOutlined />}
          value={searchQuery}
          onChange={handleInputChange}
          allowClear
        />
      </div>
      <div className={styles.contentWrapper}>{renderContent()}</div>
    </div>
  );
};


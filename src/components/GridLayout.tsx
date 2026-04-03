import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

// Интерфейс для пропсов компонента GridLayout
interface GridLayoutProps {
  children: React.ReactNode;
  columns?: number;
  spacing?: number;
}

// Компонент адаптивной сетки
export function GridLayout({ 
  children, 
  columns = 2, 
  spacing = 12 
}: GridLayoutProps) {
  // Получаем текущую ширину экрана
  const { width } = useWindowDimensions();
  
  // Вычисляем ширину одного элемента сетки
  const itemWidth = (width - spacing * (columns + 1)) / columns;
  
  // Преобразуем children в массив
  const items = React.Children.toArray(children);
  
  // Разбиваем элементы на строки
  const rows: React.ReactNode[][] = [];
  for (let i = 0; i < items.length; i += columns) {
    rows.push(items.slice(i, i + columns));
  }
  
  return (
    <View style={[styles.container, { padding: spacing }]}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={[styles.row, { marginBottom: spacing }]}>
          {row.map((item, colIndex) => (
            <View
              key={colIndex}
              style={[
                styles.item,
                {
                  width: itemWidth,
                  marginRight: colIndex < columns - 1 ? spacing : 0
                }
              ]}
            >
              {item}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

// Интерфейс для пропсов карточки
interface CardProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

// Компонент карточки
export function Card({ title, subtitle, children }: CardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {subtitle && <Text style={styles.cardSubtitle}>{subtitle}</Text>}
      {children}
    </View>
  );
}

// Стили компонентов
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  item: {
    flex: 1,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
});
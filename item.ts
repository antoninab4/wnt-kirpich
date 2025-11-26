export interface Item {
  item_id: number;
  item_type: 'booster' | 'skin' | 'life';
  quantity: number;
}
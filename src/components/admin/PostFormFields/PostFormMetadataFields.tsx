import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface PostFormMetadataFieldsProps {
  category: string;
  onCategoryChange: (value: string) => void;
  date: string;
  onDateChange: (value: string) => void;
}

const CATEGORIES = [
  'Tecnologia',
  'Criatividade',
  'Automação',
  'Desenvolvimento',
  'Infraestrutura',
] as const;

/**
 * PostFormMetadataFields Component
 * 
 * Category and date fields for the post form.
 */
export const PostFormMetadataFields = ({
  category,
  onCategoryChange,
  date,
  onDateChange,
}: PostFormMetadataFieldsProps) => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Categoria</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={category} onValueChange={onCategoryChange}>
            <SelectTrigger aria-label="Categoria do post">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data de Publicação</CardTitle>
        </CardHeader>
        <CardContent>
          <input
            type="date"
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Data de publicação do post"
          />
        </CardContent>
      </Card>
    </div>
  );
};

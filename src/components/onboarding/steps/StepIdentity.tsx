import { useOnboardingStore } from "@/stores/useOnboardingStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ZODIACS } from "@/constants/onboarding";

type ZodiacValue = (typeof ZODIACS)[number];

export function StepIdentity() {
  const data = useOnboardingStore((s) => s.data);
  const setData = useOnboardingStore((s) => s.setData);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Name</Label>
        <Input
          value={data.name}
          onChange={(e) => setData({ name: e.target.value })}
          placeholder="Enter your name"
        />
      </div>

      <div className="space-y-2">
        <Label>Surname</Label>
        <Input
          value={data.surname}
          onChange={(e) => setData({ surname: e.target.value })}
          placeholder="Enter your surname"
        />
      </div>

      <div className="space-y-2">
        <Label>Zodiac</Label>
        <Select
          value={data.zodiac}
          onValueChange={(v) => setData({ zodiac: v as ZodiacValue })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select your zodiac sign" />
          </SelectTrigger>
          <SelectContent>
            {ZODIACS.map((z) => (
              <SelectItem key={z} value={z}>
                {z}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

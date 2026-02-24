import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  type ViewStyle,
} from 'react-native';
import type { Question, QuestionType } from '../../types';
import { CodeBlock } from '../CodeBlock';

interface QuestionRendererProps {
  question: Question;
  onAnswer: (answer: string | string[]) => void;
  disabled?: boolean;
  userAnswer?: string | string[] | null;
  isCorrect?: boolean | null;
}

function getOptionStyle(
  opt: string,
  disabled: boolean,
  userAnswer: string | string[] | null | undefined,
  isCorrect: boolean | null | undefined,
  correctAnswer: string | string[]
): ViewStyle[] {
  if (!disabled || userAnswer == null || isCorrect == null) {
    return [styles.option];
  }
  const userStr = Array.isArray(userAnswer) ? userAnswer.join('|') : String(userAnswer);
  const isSelected = userStr === opt;
  const isCorrectOpt =
    (Array.isArray(correctAnswer) && correctAnswer.includes(opt)) ||
    (!Array.isArray(correctAnswer) && String(correctAnswer) === opt);

  if (isSelected && isCorrect) return [styles.option, styles.optionCorrect];
  if (isSelected && !isCorrect) return [styles.option, styles.optionWrong];
  if (!isSelected && !isCorrect && isCorrectOpt) return [styles.option, styles.optionCorrect];
  return [styles.option, styles.optionDisabled];
}

function MultipleChoice({
  question,
  onAnswer,
  disabled,
  userAnswer,
  isCorrect,
}: QuestionRendererProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const options = question.options ?? [];
  const correctAnswer = question.correctAnswer;

  return (
    <View style={styles.options}>
      {options.map((opt) => (
        <TouchableOpacity
          key={opt}
          style={[
            ...getOptionStyle(opt, !!disabled, userAnswer, isCorrect, correctAnswer),
            !disabled && selected === opt ? styles.optionSelected : null,
          ]}
          onPress={() => {
            if (disabled) return;
            setSelected(opt);
            onAnswer(opt);
          }}
          disabled={!!disabled}
        >
          <Text style={styles.optionText}>{opt}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function TrueFalse({
  question,
  onAnswer,
  disabled,
  userAnswer,
  isCorrect,
}: QuestionRendererProps) {
  const options = ['true', 'false'];
  const correctAnswer = question.correctAnswer;

  return (
    <View style={styles.options}>
      {options.map((opt) => (
        <TouchableOpacity
          key={opt}
          style={getOptionStyle(opt, !!disabled, userAnswer, isCorrect, correctAnswer)}
          onPress={() => !disabled && onAnswer(opt)}
          disabled={!!disabled}
        >
          <Text style={styles.optionText}>{opt}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function FillBlank({
  question,
  onAnswer,
  disabled,
  isCorrect,
}: QuestionRendererProps) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    if (value.trim()) {
      onAnswer(value.trim());
    }
  };

  return (
    <View style={styles.fillBlank}>
      <TextInput
        style={[
          styles.input,
          disabled && isCorrect === true && styles.inputCorrect,
          disabled && isCorrect === false && styles.inputWrong,
        ]}
        placeholder="Type your answer..."
        placeholderTextColor="#6b7280"
        value={value}
        onChangeText={setValue}
        onSubmitEditing={handleSubmit}
        editable={!Boolean(disabled)}
      />
      <TouchableOpacity
        style={[styles.submitBtn, disabled && styles.optionDisabled]}
        onPress={handleSubmit}
        disabled={!!(disabled || !value.trim())}
      >
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

function OutputPrediction({ question, onAnswer, disabled }: QuestionRendererProps) {
  return (
    <MultipleChoice
      question={question}
      onAnswer={onAnswer}
      disabled={disabled}
    />
  );
}

function ArrangeOrder({ question, onAnswer, disabled }: QuestionRendererProps) {
  const options = (question.options ?? []).slice();
  const [order, setOrder] = useState<string[]>([]);
  const [remaining, setRemaining] = useState<string[]>(options);

  const select = (item: string) => {
    if (disabled) return;
    setOrder((o) => [...o, item]);
    setRemaining((r) => r.filter((x) => x !== item));
  };

  const submit = () => {
    if (order.length === options.length) {
      onAnswer(order);
    }
  };

  return (
    <View style={styles.arrange}>
      <Text style={styles.arrangeHint}>Tap in correct order:</Text>
      <View style={styles.arrangeSelected}>
        {order.map((item, i) => (
          <TouchableOpacity
            key={`${item}-${i}`}
            style={styles.arrangeChip}
            onPress={() => {
              if (disabled) return;
              setOrder((o) => o.filter((_, idx) => idx !== i));
              setRemaining((r) => [...r, item]);
            }}
            disabled={!!disabled}
          >
            <Text style={styles.chipText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.arrangePool}>
        {remaining.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.arrangeChip, styles.arrangeChipPool]}
            onPress={() => select(item)}
            disabled={!!disabled}
          >
            <Text style={styles.chipText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity
        style={[styles.submitBtn, disabled && styles.optionDisabled]}
        onPress={submit}
        disabled={!!(disabled || order.length !== options.length)}
      >
        <Text style={styles.submitText}>Submit Order</Text>
      </TouchableOpacity>
    </View>
  );
}

function SpotBug({ question, onAnswer, disabled }: QuestionRendererProps) {
  return (
    <MultipleChoice
      question={question}
      onAnswer={onAnswer}
      disabled={disabled}
    />
  );
}

const RENDERERS: Record<QuestionType, React.FC<QuestionRendererProps>> = {
  multiple_choice: MultipleChoice,
  true_false: TrueFalse,
  fill_blank: FillBlank,
  output_prediction: OutputPrediction,
  arrange_order: ArrangeOrder,
  spot_bug: SpotBug,
};

export function QuestionRenderer(props: QuestionRendererProps) {
  const Renderer = RENDERERS[props.question.type] ?? MultipleChoice;
  return <Renderer {...props} />;
}

const styles = StyleSheet.create({
  options: {
    gap: 12,
  },
  option: {
    backgroundColor: '#1e1e2e',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    borderColor: '#6366f1',
    backgroundColor: '#1e1e3a',
  },
  optionCorrect: {
    borderColor: '#22c55e',
    backgroundColor: '#0f1f14',
  },
  optionWrong: {
    borderColor: '#ef4444',
    backgroundColor: '#1f0f0f',
  },
  optionDisabled: {
    opacity: 0.6,
  },
  optionText: {
    color: '#fff',
    fontSize: 16,
  },
  fillBlank: {
    gap: 12,
  },
  input: {
    backgroundColor: '#1e1e2e',
    color: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  inputCorrect: {
    borderColor: '#22c55e',
    backgroundColor: '#0f1f14',
  },
  inputWrong: {
    borderColor: '#ef4444',
    backgroundColor: '#1f0f0f',
  },
  submitBtn: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  arrange: {
    gap: 16,
  },
  arrangeHint: {
    color: '#6b7280',
    fontSize: 14,
  },
  arrangeSelected: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  arrangePool: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  arrangeChip: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  arrangeChipPool: {
    backgroundColor: '#1e1e2e',
  },
  chipText: {
    color: '#fff',
    fontSize: 14,
  },
});

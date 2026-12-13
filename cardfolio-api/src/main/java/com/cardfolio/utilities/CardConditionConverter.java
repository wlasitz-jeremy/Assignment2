package com.cardfolio.utilities;

import com.cardfolio.domain.enums.CardCondition;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;
import java.util.stream.Stream;

@Converter(autoApply = true)
public class CardConditionConverter implements AttributeConverter<CardCondition, String> {

    @Override
    public String convertToDatabaseColumn(CardCondition condition) {
        if (condition == null) {
            return null;
        }
        return condition.getLabel();
    }

    @Override
    public CardCondition convertToEntityAttribute(String dbData) {
        if (dbData == null) {
            return null;
        }
        return Stream.of(CardCondition.values())
                .filter(c -> c.getLabel().equals(dbData))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Unknown card condition: " + dbData));
    }
}

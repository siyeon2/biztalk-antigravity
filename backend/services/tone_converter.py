from pathlib import Path
from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_upstage import ChatUpstage

from prompts.templates import PROMPTS

load_dotenv(Path(__file__).resolve().parents[2] / ".env")

_llm = ChatUpstage(model="solar-pro4")


async def convert_tone(text: str, target_audience: str) -> str:
    """수신 대상에 맞는 시스템 프롬프트를 적용해 업무 말투로 변환합니다."""
    system_prompt = PROMPTS.get(target_audience)
    if system_prompt is None:
        raise ValueError(f"지원하지 않는 수신 대상입니다: {target_audience}")

    response = await _llm.ainvoke(
        [
            SystemMessage(content=system_prompt),
            HumanMessage(content=text),
        ]
    )
    return str(response.content).strip()
